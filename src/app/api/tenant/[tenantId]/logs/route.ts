import { NextRequest, NextResponse } from 'next/server';
import { getTenantContext } from '@/middleware/tenant-isolation';

interface LogsQueryParams {
  page?: string;
  limit?: string;
  level?: string;
  source?: string;
  startDate?: string;
  endDate?: string;
}

export async function GET(
  request: NextRequest,
  { params }: { params: { tenantId: string } }
) {
  try {
    // 1. Récupérer le contexte tenant depuis les headers (ajoutés par le middleware)
    const context = getTenantContext(request);
    const { tenantId: contextTenantId, userId } = context;
    
    // 2. Vérifier que le tenantId de l'URL correspond au contexte
    if (params.tenantId !== contextTenantId) {
      return NextResponse.json(
        { error: 'Accès non autorisé à ce tenant' },
        { status: 403 }
      );
    }

    // 3. Parser les paramètres de requête
    const { searchParams } = new URL(request.url);
    const queryParams: LogsQueryParams = {
      page: searchParams.get('page') || '1',
      limit: searchParams.get('limit') || '50',
      level: searchParams.get('level') || undefined,
      source: searchParams.get('source') || undefined,
      startDate: searchParams.get('startDate') || undefined,
      endDate: searchParams.get('endDate') || undefined,
    };

    // 4. Appeler votre backend API avec isolation tenant
    const backendUrl = `${process.env.BACKEND_URL}/api/tenants/${params.tenantId}/logs`;
    const backendResponse = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${process.env.INTERNAL_API_KEY}`,
        'X-Tenant-Id': params.tenantId,
        'X-User-Id': userId!,
        'Content-Type': 'application/json',
      },
    });

    if (!backendResponse.ok) {
      throw new Error(`Backend API error: ${backendResponse.status}`);
    }

    const logs = await backendResponse.json();

    // 5. Ajouter des headers de sécurité
    const response = NextResponse.json(logs);
    response.headers.set('X-Tenant-Id', params.tenantId);
    response.headers.set('Cache-Control', 'private, no-cache');
    
    return response;

  } catch (error) {
    console.error('Erreur lors de la récupération des logs:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { tenantId: string } }
) {
  try {
    const context = getTenantContext(request);
    const { tenantId: contextTenantId, userId } = context;
    
    if (params.tenantId !== contextTenantId) {
      return NextResponse.json(
        { error: 'Accès non autorisé à ce tenant' },
        { status: 403 }
      );
    }

    // Récupérer le body de la requête
    const body = await request.json();

    // Valider les permissions (exemple: export de logs)
    const hasExportPermission = await verifyUserPermission(
      userId!,
      params.tenantId,
      'tenant.logs.export'
    );

    if (!hasExportPermission) {
      return NextResponse.json(
        { error: 'Permission insuffisante pour exporter les logs' },
        { status: 403 }
      );
    }

    // Appeler le backend pour déclencher l'export
    const backendUrl = `${process.env.BACKEND_URL}/api/tenants/${params.tenantId}/logs/export`;
    const backendResponse = await fetch(backendUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.INTERNAL_API_KEY}`,
        'X-Tenant-Id': params.tenantId,
        'X-User-Id': userId!,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!backendResponse.ok) {
      throw new Error(`Backend API error: ${backendResponse.status}`);
    }

    const result = await backendResponse.json();
    return NextResponse.json(result);

  } catch (error) {
    console.error('Erreur lors de l\'export des logs:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}

// Fonction utilitaire pour vérifier les permissions
async function verifyUserPermission(
  userId: string,
  tenantId: string,
  permission: string
): Promise<boolean> {
  try {
    const response = await fetch(
      `${process.env.BACKEND_URL}/api/users/${userId}/tenants/${tenantId}/permissions/${permission}`,
      {
        headers: {
          'Authorization': `Bearer ${process.env.INTERNAL_API_KEY}`,
        },
      }
    );
    
    return response.ok;
  } catch (error) {
    console.error('Erreur de vérification de permission:', error);
    return false;
  }
}