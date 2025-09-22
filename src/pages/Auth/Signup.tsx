import { useAuth } from "../../context/AuthContext";
import AuthForm from "./components/AuthenticationForm";


export default function Signup() {
  const { signup } = useAuth();

  return (
    <AuthForm
      title="Create an Account"
      onSubmit={signup}
      buttonText="Sign Up"
      footerText="Already have an account?"
      footerLink="/login"
      footerLinkText="Login"
    />
  );
}
