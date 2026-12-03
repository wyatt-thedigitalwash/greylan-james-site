import GreylanSignup from '@/components/rivet/GreylanSignup';

// The /sign-up page form: the shared Rivet signup, fine print centered as before.
export default function SignUpForm() {
  return (
    <div className="mt-10 text-left">
      <GreylanSignup centered />
    </div>
  );
}
