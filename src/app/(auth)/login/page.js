import { AuthLayout } from "@/components/auth/auth-layout";
import { LoginForm } from "./login-form";

export const metadata = {
    title: "Masuk | NexOne",
    description: "Masuk ke akun NexOne Anda.",
};

export default function LoginPage() {
    return (
        <AuthLayout
            title="Selamat Datang Kembali"
            description="Masukkan kredensial Anda untuk mengakses dashboard."
        >
            <LoginForm />
        </AuthLayout>
    );
}
