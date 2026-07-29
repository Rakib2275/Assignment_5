"use client"

import Link from "next/link"
import {
  LayoutDashboard,
  CreditCard,
  Settings,
  User,
  LifeBuoy,
  LogOut,
  Command,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { logout } from "@/service/logout"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "News", href: "/news" },
  { label: "Premium", href: "/premium" },
]

const userMenuItems = [
  { label: "Profile", href: "/profile", icon: User },
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Settings", href: "/settings", icon: Settings },
]

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

type IUser = {
  success : boolean,
  message : string,
  data : {
        profile : {
            id : string,
            name : string,
            email : string,
            activeStatus : string,
            role : string,
            createdAt : string,
            updatedAt : string,
            profile : {
                id : string,
                profilePhoto : string,
                bio : string | null,
                userId : string,
                createdAt : string,
                updatedAt : string
            }
        }
  }
}
type NavbarProps = {
  user : IUser
}

export function Navbar({user} :NavbarProps) {
  const router = useRouter();
  const profileName = user.data?.profile.name ?? "User"
  const profileEmail = user.data?.profile.email ?? ""
  const profilePhoto = user.data?.profile.profile?.profilePhoto ?? ""
  const initials = getInitials(profileName)

  const handleUserMenuAction = async (action: string) => {
    if (action === "logout") {
      await logout();
      toast.success("User Logged Out Successfully!");
      router.push("/login");
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto flex h-16 w-full items-center justify-between gap-4 px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Command className="size-5" />
          </span>

          <span className="text-lg font-semibold tracking-tight text-foreground">
            Nextjs
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Button
              key={link.href}
              variant="ghost"
              size="sm"
              asChild
            >
              <Link href={link.href}>
                {link.label}
              </Link>
            </Button>
          ))}
        </div>

        {/* User dropdown */}
        {
          user.success ? (
            <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Open user menu"
              className="rounded-full outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Avatar className="size-9">
                {profilePhoto ? (
                  <AvatarImage src={profilePhoto} alt={profileName} />
                ) : (
                  <AvatarFallback className="cursor-pointer">
                    {initials}
                  </AvatarFallback>
                )}
              </Avatar>
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">
                    {profileName}
                  </span>

                  <span className="text-xs font-normal text-muted-foreground">
                    {profileEmail}
                  </span>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              {userMenuItems.map((item) => {
                const Icon = item.icon

                return (
                  <DropdownMenuItem
                    key={item.href}
                    asChild
                  >
                    <Link href={item.href}>
                      <Icon />
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                )
              })}
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem onClick={async () => {
              await handleUserMenuAction("logout")
            }}
             variant="destructive">
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
          ): <Link href={"/auth/login"}>
              <Button className="bg-green-600 cursor-pointer">Login</Button>
          </Link>
        }

      </nav>
    </header>
  )
}