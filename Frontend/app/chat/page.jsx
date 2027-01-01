import ProtectedRoute from '@/components/shared/ProtectedRoute';
import LetsStartpage from '@/features/LetsStart/LetsStart.page';

export default function Page() {
  return (
    <ProtectedRoute>
      <LetsStartpage />
    </ProtectedRoute>
  );
}
