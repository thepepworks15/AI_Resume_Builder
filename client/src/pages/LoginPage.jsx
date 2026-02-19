import PageWrapper from '../components/layout/PageWrapper';
import Navbar from '../components/layout/Navbar';
import LoginForm from '../components/auth/LoginForm';

export default function LoginPage() {
  return (
    <PageWrapper>
      <Navbar />
      <LoginForm />
    </PageWrapper>
  );
}
