import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const VerifyRequest = () => {
  return (
    <Card className="w-full mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-xl">Please check your email</CardTitle>
        <CardDescription>We have sent a verification email code to your email address. Please, open the email and paste the code below.</CardDescription>
      </CardHeader>
      <CardContent>
        This
      </CardContent>
    </Card>
  );
};

export default VerifyRequest;