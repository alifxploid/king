import { AuthLayout } from "@/components/auth/auth-layout";
import { RegisterForm } from "./register-form";

export const metadata = {
    title: "Daftar | NexOne",
    description: "Buat akun baru di NexOne.",
};

export default function RegisterPage() {
    return (
        <AuthLayout
            title="Mulai Perjalanan Anda"
            description="Buat akun gratis hari ini dan bangun aplikasi lebih cepat."
        >
            <RegisterForm />
        </AuthLayout>
    );
}
