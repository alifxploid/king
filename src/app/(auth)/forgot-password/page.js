import { AuthLayout } from "@/components/auth/auth-layout";
import { ForgotForm } from "./forgot-form";

export const metadata = {
    title: "Lupa Password | NexOne",
    description: "Reset password akun NexOne Anda.",
};

export default function ForgotPasswordPage() {
    return (
        <AuthLayout
            title="Reset Password"
            description="Masukkan alamat email Anda dan kami akan mengirimkan tautan untuk mengatur ulang password."
        >
            <ForgotForm />
        </AuthLayout>
    );
}
