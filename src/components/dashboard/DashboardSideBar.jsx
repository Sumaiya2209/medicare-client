"use client";

import { Bell, Envelope, Gear, House, LayoutSideContentLeft, Magnifier, Person, Stethoscope } from "@gravity-ui/icons";
import { Drawer } from "@heroui/react";
import { useSession, signOut } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import getSafeImageSrc from "@/lib/utils/images";

export function DashBoardSideBar() {
  const { data, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  const user = data?.user;
  const name = user?.name || "User";
  const role = user?.role;
  const imageUrl = getSafeImageSrc(user?.image);

  const navItems = [

    ...(role === "patient"
      ? [
        { icon: House, label: "Overview", href: "/dashboard/patient/overview" },
        { icon: Magnifier, label: "My Appointments", href: "/dashboard/patient/appointment" },
        { icon: Bell, label: "Payment History", href: "/dashboard/patient/paymenthistory" },
        { icon: Envelope, label: "My Reviews", href: "/dashboard/patient/reviews" },
        { icon: Person, label: "Profile", href: "/dashboard/profile" },
      ]
      : []),

    ...(role === "doctor"
      ? [
        { icon: House, label: "Overview", href: "/dashboard/doctor/overview" },
        { icon: Bell, label: "Manage Schedule", href: "/dashboard/doctor/schedule" },
        { icon: Envelope, label: "Appointment Requests", href: "/dashboard/doctor/appointments" },
        { icon: Person, label: "Prescriptions", href: "/dashboard/doctor/prescription" },
        { icon: Person, label: "Profile", href: "/dashboard/doctor/profile" },
      ]
      : []),

    ...(role === "admin"
      ? [
        { icon: House, label: "Overview", href: "/dashboard/admin/overview" },
        { icon: Person, label: "Manage Users", href: "/dashboard/admin/users" },
        { icon: Stethoscope, label: "Manage Doctors", href: "/dashboard/admin/doctors" },
        { icon: Magnifier, label: "Appointments", href: "/dashboard/admin/appointments" },
        { icon: Envelope, label: "My Reviews", href: "/dashboard/admin/reviews" },
        { icon: Person, label: "Profile", href: "/dashboard/profile" },
      ]
      : []),

  ];

  const handleSignout = async () => {
    await signOut();
    router.push("/");
  };

  const navContent = (
    <div className="flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-4 mb-6 border rounded-2xl shadow-xl p-4">
          <Image
            src={imageUrl}
            alt="Profile Picture"
            width={64}
            height={64}
            className="h-16 w-16 rounded-full object-cover ring-2 ring-blue-900"
          />

          <div className="ml-3 ">
            <h2 className="text-lg font-bold ">{name}</h2>
            <p className="text-sm text-zinc-400">Welcome back</p>
            <span className="mt-2 inline-flex rounded-full bg-blue-950 px-3 py-1 text-xs font-medium text-blue-100 capitalize">
              {role}
            </span>
          </div>
        </div>

        {/* Top Button */}
        <Link
          href="/auth/finddoctors"
          className="mb-6 w-full bg-blue-950 text-white hover:bg-blue-950 p-6 font-bold rounded-2xl block text-center"
        >
          + Book Appointment
        </Link>

        {/* Menu */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all
                    ${isActive
                    ? "bg-blue-950 !text-white"
                    : "hover:bg-blue-950 hover:!text-white"
                  }
              `}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-zinc-800 pt-4 mt-50">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm hover:bg-blue-950 hover:!text-white"
        >
          <Gear className="h-5 w-5" />
          Settings
        </button>

        <button
          onClick={handleSignout}
          type="button"
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm hover:bg-blue-950 hover:!text-white"
        >
          <LayoutSideContentLeft className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-90 sticky top-0 border-r border-default p-4 lg:block">
        {navContent}
      </aside>
      <Drawer>
        <Drawer.Trigger
          className="lg:hidden fixed top-3 left-3 z-50 inline-flex items-center justify-center gap-2 rounded-xl border border-default bg-background/80 px-3 py-2 text-sm font-medium backdrop-blur hover:bg-blue-950 hover:text-white"
          aria-label="Open navigation menu"
        >
          <LayoutSideContentLeft className="h-5 w-5" />
          <span>Menu</span>
        </Drawer.Trigger>
        <Drawer.Backdrop>
          <Drawer.Content placement="left" className="max-w-xs">
            <Drawer.Dialog>
              <Drawer.Header className="flex items-center justify-between">
                <Drawer.Heading>Navigation</Drawer.Heading>
                <Drawer.CloseTrigger className="text-zinc-400 hover:text-white" />
              </Drawer.Header>
              <Drawer.Body className="overflow-y-auto">
                {navContent}
              </Drawer.Body>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </>
  );
}