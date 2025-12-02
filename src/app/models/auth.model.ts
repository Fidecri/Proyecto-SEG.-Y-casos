export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  rolNombre: 'ADMIN' | 'USER';
}

export interface AuthResponse {
  token: string;
  username: string;
  rol: string;
}

export interface Usuario {
  id: number;
  username: string;
  rol: string;
}
