import { BookOpen, Info, LifeBuoy, Menu, X } from "lucide-react"
import { Link } from "react-router-dom"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

// Navigation links array to be used in both desktop and mobile menus
const navigationLinks = [
    { href: "/", label: "Home" },
    {
        label: "About Us",
        submenu: true,
        type: "icon",
        items: [
            { href: "#", label: "About Us", icon: "Info" },
            { href: "#", label: "Our Story", icon: "BookOpen" },
            { href: "#", label: "Mission & Vision", icon: "LifeBuoy" },
        ],
    },
    {
        label: "Judges",
        submenu: true,
        type: "simple",
        items: [
            { href: "#", label: "Supreme Court Judges" },
            { href: "#", label: "High Court Judges" },
            { href: "#", label: "District Court Judges" },
        ],
    },
    {
        label: "Services",
        submenu: true,
        type: "description",
        items: [
            {
                href: "#",
                label: "Case Status",
                description: "Check the current status of your case instantly.",
            },
            {
                href: "#",
                label: "e-Filing",
                description: "File your cases online securely and efficiently.",
            },
            {
                href: "#",
                label: "Certified Copies",
                description: "Request and download certified copies of judgments.",
            },
        ],
    },
]

import { useState, useEffect } from "react"

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true)
            } else {
                setIsScrolled(false)
            }
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <header className={cn(
            "fixed top-0 w-full z-50 px-4 lg:px-6 flex items-center transition-all duration-300",
            isScrolled
                ? "h-16 bg-slate-900/90 backdrop-blur-md border-b border-white/10 shadow-lg"
                : "h-20 bg-slate-900/80 backdrop-blur-sm" // Always dark blue, slightly larger when at top
        )}>
            <div className="flex items-center justify-between gap-4 w-full h-full">
                {/* Left side */}
                <div className="flex items-center gap-2">
                    {/* Mobile menu trigger */}
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                className="group size-8 md:hidden text-white hover:bg-white/10"
                                variant="ghost"
                                size="icon"
                            >
                                <Menu className="h-5 w-5 transition-all group-aria-expanded:scale-0 group-aria-expanded:opacity-0" />
                                <X className="absolute h-5 w-5 scale-0 opacity-0 transition-all group-aria-expanded:scale-100 group-aria-expanded:opacity-100" />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent align="start" className="w-64 p-1 md:hidden bg-slate-900 border-slate-800 text-slate-200">
                            <NavigationMenu className="max-w-none *:w-full">
                                <NavigationMenuList className="flex-col items-start gap-0 md:gap-2">
                                    {navigationLinks.map((link, index) => (
                                        <NavigationMenuItem key={index} className="w-full">
                                            {link.submenu ? (
                                                <>
                                                    <div className="text-slate-400 px-2 py-1.5 text-xs font-bold uppercase tracking-wider">
                                                        {link.label}
                                                    </div>
                                                    <ul>
                                                        {link.items?.map((item, itemIndex) => (
                                                            <li key={itemIndex}>
                                                                <NavigationMenuLink
                                                                    href={item.href}
                                                                    className="block py-2 px-2 hover:bg-white/10 rounded-md transition-colors text-slate-200"
                                                                >
                                                                    {item.label}
                                                                </NavigationMenuLink>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </>
                                            ) : (
                                                <NavigationMenuLink href={link.href} className="block py-2 px-2 font-bold hover:bg-white/10 rounded-md transition-colors text-white">
                                                    {link.label}
                                                </NavigationMenuLink>
                                            )}
                                            {/* Add separator between different types of items */}
                                            {index < navigationLinks.length - 1 && (
                                                <div
                                                    role="separator"
                                                    aria-orientation="horizontal"
                                                    className="bg-slate-800 -mx-1 my-1 h-px w-full"
                                                />
                                            )}
                                        </NavigationMenuItem>
                                    ))}
                                </NavigationMenuList>
                            </NavigationMenu>
                        </PopoverContent>
                    </Popover>
                    {/* Main nav */}
                    <div className="flex items-center gap-12">
                        {/* Logo - Updated size and removed text */}
                        <Link className="flex items-center justify-center gap-4 group pl-4" to="/">
                            <img
                                src="/logo-white.png"
                                alt="Logo"
                                className={cn(
                                    "w-auto object-contain transition-all duration-300 group-hover:scale-105",
                                    isScrolled ? "h-12" : "h-16"
                                )}
                            />
                        </Link>

                        {/* Navigation menu */}
                        <div className="max-md:hidden">
                            <NavigationMenu>
                                <NavigationMenuList>
                                    {navigationLinks.map((link, index) => (
                                        <NavigationMenuItem key={index}>
                                            {link.submenu ? (
                                                <>
                                                    <NavigationMenuTrigger className="text-slate-200 hover:text-white bg-transparent px-4 py-2 font-bold text-lg hover:bg-white/5 data-[state=open]:bg-white/5 transition-all">
                                                        {link.label}
                                                    </NavigationMenuTrigger>
                                                    <NavigationMenuContent>
                                                        <ul className={cn(
                                                            "grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] bg-slate-900 border border-slate-800",
                                                            link.type === "description" && "md:grid-cols-1"
                                                        )}>
                                                            {link.items?.map((item: { href: string; label: string; icon?: string; description?: string }, itemIndex) => (
                                                                <li key={itemIndex}>
                                                                    <NavigationMenuLink asChild>
                                                                        <a
                                                                            href={item.href}
                                                                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-white/5 focus:bg-white/5"
                                                                        >
                                                                            {/* Display icon if present */}
                                                                            {link.type === "icon" && (
                                                                                <div className="flex items-center gap-2 text-slate-200">
                                                                                    {item.icon === "BookOpen" && (
                                                                                        <BookOpen
                                                                                            size={16}
                                                                                            className="text-[#d4a53a]"
                                                                                            aria-hidden="true"
                                                                                        />
                                                                                    )}
                                                                                    {item.icon === "LifeBuoy" && (
                                                                                        <LifeBuoy
                                                                                            size={16}
                                                                                            className="text-[#d4a53a]"
                                                                                            aria-hidden="true"
                                                                                        />
                                                                                    )}
                                                                                    {item.icon === "Info" && (
                                                                                        <Info
                                                                                            size={16}
                                                                                            className="text-[#d4a53a]"
                                                                                            aria-hidden="true"
                                                                                        />
                                                                                    )}
                                                                                    <div className="text-sm font-bold leading-none">
                                                                                        {item.label}
                                                                                    </div>
                                                                                </div>
                                                                            )}

                                                                            {/* Display label with description if present */}
                                                                            {link.type === "description" && (
                                                                                <div className="text-slate-200">
                                                                                    <div className="text-sm font-bold leading-none mb-1 text-[#d4a53a]">
                                                                                        {item.label}
                                                                                    </div>
                                                                                    <p className="line-clamp-2 text-sm leading-snug text-slate-400 font-medium">
                                                                                        {item.description}
                                                                                    </p>
                                                                                </div>
                                                                            )}

                                                                            {/* Display simple label if simple type */}
                                                                            {link.type === "simple" && (
                                                                                <div className="text-sm font-bold leading-none text-slate-200 group-hover:text-[#d4a53a] transition-colors">
                                                                                    {item.label}
                                                                                </div>
                                                                            )}
                                                                        </a>
                                                                    </NavigationMenuLink>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </NavigationMenuContent>
                                                </>
                                            ) : (
                                                <NavigationMenuLink asChild>
                                                    <Link
                                                        to={link.href || "#"}
                                                        className="text-slate-200 hover:text-white py-2 px-4 font-bold text-lg transition-colors hover:bg-white/5 rounded-md"
                                                    >
                                                        {link.label}
                                                    </Link>
                                                </NavigationMenuLink>
                                            )}
                                        </NavigationMenuItem>
                                    ))}
                                </NavigationMenuList>
                                <NavigationMenuViewport className="bg-slate-900 border-slate-800" />
                            </NavigationMenu>
                        </div>
                    </div>
                </div>
                {/* Right side */}
                <div className="flex items-center gap-8">
                    <Link className="text-lg font-bold text-slate-300 hover:text-[#d4a53a] transition-colors" to="/login">
                        Login
                    </Link>
                    <Link to="/register">
                        <Button className="bg-[#d4a53a] hover:bg-[#b88d2f] text-[#1e3a5f] text-sm md:text-base px-6 py-2 h-10 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 font-bold rounded-lg">
                            Get Started
                        </Button>
                    </Link>
                </div>
            </div>
        </header>
    )
}

