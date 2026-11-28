import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request){
    console.log('executing middleware.....');
    const token = request.cookies.get('token')?.value;
    const {pathname} = request.nextUrl;


    const isProtectedRoute = pathname.startsWith('/dashboard') || pathname.startsWith('/doctors') || pathname.startsWith("/patients");


    const isAuthRoute = pathname === '/login'


    if(isProtectedRoute && !token){
        return NextResponse.redirect(new URL('/login', request.url));

    }

    if(token && isProtectedRoute){
        try {
            const secret = new TextEncoder().encode(process.env.JWT_SECRET);
            await jwtVerify(token, secret);
        } catch (error) {
            const response = NextResponse.redirect(new URL('/login', request.url));
            response.cookies.delete('token');
            return response;
        }
    }

    if (isAuthRoute && token) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
}

// Only run middleware on these specific paths to save performance
export const config = {
  matcher: ['/dashboard/:path*', '/doctors/:path*', '/patients/:path*', '/login'],
};