import { Outlet } from "react-router";
import { SmilixLogo } from "@/shared/components/SmilixLogo";

export function AuthLayout() {
  return (
    <div className="min-h-screen flex bg-background">
      {/* Desktop: Left branding panel */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[45%] relative items-center justify-center bg-gradient-primary">
        {/* Decorative circles */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-white/5" />
          <div className="absolute -bottom-32 -right-16 w-96 h-96 rounded-full bg-white/5" />
          <div className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full bg-white/5" />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 px-12 text-center">
          <SmilixLogo size="lg" className="[&_text]:fill-white [&_path]:stroke-white" />
          <p className="text-white/80 text-lg max-w-sm leading-relaxed">
            Your smile, our priority. Book appointments, track your dental
            health, and stay connected with your care team.
          </p>
        </div>
      </div>

      {/* Right / Mobile: Form area */}
      <div className="flex-1 flex flex-col">
        {/* Mobile: Logo header */}
        <div className="lg:hidden flex justify-center pt-10 pb-4">
          <SmilixLogo size="md" />
        </div>

        {/* Form outlet */}
        <div className="flex-1 flex items-center justify-center px-6 py-8">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
