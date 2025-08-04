import { NextRequest, NextResponse } from 'next/server';
import { verify } from 'jsonwebtoken';

interface TenantAccessClaim {
  userId: string;
  tenantId: string;
  role: string;
  permissions: string[];
}

export async function tenantIsolationMiddleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  
  // Extraire le tenantId de l'URL
  const tenantId = extractTenantId(request);
  
  if (!tenantId) {
    // Pas de tenant spécifié, rediriger vers la sélection
    url.pathname = '/select-tenant';
    return NextResponse.redirect(url);
  }

  // Vérifier l'authentification
  const token = request.cookies.get('auth_token')?.value;
  if (!token) {
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  try {
    // Vérifier le token et l'accès au tenant
    const payload = verify(token, process.env.JWT_SECRET!) as any;
    
    // Vérifier que l'utilisateur a accès à ce tenant
    const hasAccess = await verifyTenantAccess(payload.userId, tenantId);
    
    if (!hasAccess) {
      url.pathname = '/unauthorized';
      return NextResponse.redirect(url);
    }

    // Ajouter les headers de contexte tenant pour les API routes
    const response = NextResponse.next();
    response.headers.set('x-tenant-id', tenantId);
    response.headers.set('x-user-id', payload.userId);
    
    return response;

  } catch (error) {
    console.error('Erreur de vérification tenant:', error);
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }
}

function extractTenantId(request: NextRequest): string | null {
  const { hostname, pathname } = request.nextUrl;
  
  // Méthode 1: Sous-domaine (ex: client1.monapp.com)
  const subdomain = hostname.split('.')[0];
  if (subdomain && subdomain !== 'www' && !hostname.includes('localhost')) {
    return subdomain;
  }
  
  // Méthode 2: Path-based (ex: /tenant/client1/dashboard)
  const pathMatch = pathname.match(/^\/tenant\/([^\/]+)/);
  if (pathMatch) {
    return pathMatch[1];
  }
  
  return null;
}

async function verifyTenantAccess(userId: string, tenantId: string): Promise<boolean> {
  try {
    // Appel à votre API backend pour vérifier l'accès
    const response = await fetch(`${process.env.BACKEND_URL}/api/users/${userId}/tenants/${tenantId}/access`, {
      headers: {
        'Authorization': `Bearer ${process.env.INTERNAL_API_KEY}`,
      },
    });
    
    return response.ok;
  } catch (error) {
    console.error('Erreur de vérification d\'accès tenant:', error);
    return false;
  }
}

// Fonction utilitaire pour les API routes
export function getTenantContext(request: NextRequest) {
  return {
    tenantId: request.headers.get('x-tenant-id'),
    userId: request.headers.get('x-user-id'),
  };
}