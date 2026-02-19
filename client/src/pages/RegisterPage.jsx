import PageWrapper from '../components/layout/PageWrapper';
import Navbar from '../components/layout/Navbar';
import RegisterForm from '../components/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <PageWrapper>
      <Navbar />
      <RegisterForm />
    </PageWrapper>
  );
}
