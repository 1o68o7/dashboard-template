import { NextRequest, NextResponse } from 'next/server';
import { sign } from 'jsonwebtoken';

interface LoginRequest {
  email: string;
  password: string;
  tenantId?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: LoginRequest = await request.json();
    const { email, password, tenantId } = body;

    // 1. Validation des données
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email et mot de passe requis' },
        { status: 400 }
      );
    }

    // 2. Authentification utilisateur via votre backend
    const authResponse = await fetch(`${process.env.BACKEND_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.INTERNAL_API_KEY}`,
      },
      body: JSON.stringify({ email, password }),
    });

    if (!authResponse.ok) {
      const error = await authResponse.json();
      return NextResponse.json(
        { error: error.message || 'Identifiants invalides' },
        { status: 401 }
      );
    }

    const authData = await authResponse.json();
    const { user } = authData;

    // 3. Récupérer les tenants accessibles pour cet utilisateur
    const tenantsResponse = await fetch(
      `${process.env.BACKEND_URL}/api/users/${user.id}/tenants`,
      {
        headers: {
          'Authorization': `Bearer ${process.env.INTERNAL_API_KEY}`,
        },
      }
    );

    let availableTenants = [];
    if (tenantsResponse.ok) {
      const tenantsData = await tenantsResponse.json();
      availableTenants = tenantsData.tenants || [];
    }

    // 4. Si un tenant spécifique est demandé, vérifier l'accès
    if (tenantId) {
      const hasAccess = availableTenants.some((t: any) => t.id === tenantId);
      if (!hasAccess) {
        return NextResponse.json(
          { error: 'Accès non autorisé à ce client' },
          { status: 403 }
        );
      }
    }

    // 5. Générer le JWT avec les informations de base
    const tokenPayload = {
      userId: user.id,
      email: user.email,
      tenants: availableTenants.map((t: any) => ({ id: t.id, name: t.name })),
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60), // 24h
    };

    const token = sign(tokenPayload, process.env.JWT_SECRET!);

    // 6. Réponse selon le nombre de tenants
    const response = {
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      tenants: availableTenants,
    };

    // 7. Configuration des cookies sécurisés
    const nextResponse = NextResponse.json(response);
    
    // Cookie HttpOnly pour le token (sécurité renforcée)
    nextResponse.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000, // 24h
      path: '/',
    });

    return nextResponse;

  } catch (error) {
    console.error('Erreur de connexion:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}

// Endpoint pour récupérer les tenants d'un utilisateur connecté
export async function GET(request: NextRequest) {
  try {
    // Récupérer le token depuis le cookie ou header
    const token = request.cookies.get('auth_token')?.value || 
                  request.headers.get('authorization')?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: 'Token manquant' },
        { status: 401 }
      );
    }

    // Vérifier et décoder le token
    const decoded = verify(token, process.env.JWT_SECRET!) as any;
    
    // Récupérer les tenants actualisés depuis le backend
    const tenantsResponse = await fetch(
      `${process.env.BACKEND_URL}/api/users/${decoded.userId}/tenants`,
      {
        headers: {
          'Authorization': `Bearer ${process.env.INTERNAL_API_KEY}`,
        },
      }
    );

    if (!tenantsResponse.ok) {
      throw new Error('Impossible de récupérer les accès');
    }

    const tenantsData = await tenantsResponse.json();

    return NextResponse.json({
      tenants: tenantsData.tenants || [],
    });

  } catch (error) {
    console.error('Erreur de récupération des tenants:', error);
    return NextResponse.json(
      { error: 'Token invalide ou expiré' },
      { status: 401 }
    );
  }
}