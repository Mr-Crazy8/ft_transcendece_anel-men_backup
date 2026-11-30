'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from "@/components/ui/card";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-2xl">Welcome</CardTitle>
          <CardDescription>
            Sign in to continue, or create a new account.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          <Button
            render={<Link href="/login" />}
            nativeButton={false}
            className="w-full"
          >
            Login
          </Button>

          <Button
            render={<Link href="/register" />}
            nativeButton={false}
            variant="outline"
            className="w-full"
          >
            Create an account
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}