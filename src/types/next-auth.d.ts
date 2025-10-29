import 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  interface User {
    id: number;
    name: string;
    email: string;
  }

  interface Session {
    user: User & {
      id: number;
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: number; 
  }
}