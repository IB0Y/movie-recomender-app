import { useAuth } from "../../context/AuthContext";
import AuthForm from "./components/AuthenticationForm";


export default function Login() {
  const { login } = useAuth();

  return (
    <AuthForm
      title="Welcome Back"
      onSubmit={login}
      buttonText="Login"
      footerText="Don't have an account?"
      footerLink="/signup"
      footerLinkText="Sign Up"
    />
  );
}
