"use client"
import { Badge, Bell, Calendar, Stethoscope } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'
import { Button } from '../ui/button';

interface HeaderProps {
    showDashboardNav?: boolean
}

interface NavigationItem {
    lable: String;
    icon: React.ComponentType<any>;
    href: String;
    active: boolean;
}

const Header: React.FC<HeaderProps> = ({ showDashboardNav = false }) => {

    const user = {
        type: "patient"
    }

    const pathName = usePathname();
    const isAuthenticated = false;

    const getDashboardNavigation = (): NavigationItem[] => {
        if (!user || showDashboardNav) return [];

        if (user?.type === "patient") {
            return [
                {
                    lable: "Appointments",
                    icon: Calendar,
                    href: "/patient/dashboard",
                    active: pathName?.includes("/patient/dashboard") || false
                }
            ]
        } else if (user?.type === "doctor") {
            return [
                {
                    lable: "Dashboard",
                    icon: Calendar,
                    href: "/doctor/dashboard",
                    active: pathName?.includes("/doctor/dashboard") || false
                },
                {
                    lable: "Appointment",
                    icon: Calendar,
                    href: "/doctor/appointment",
                    active: pathName?.includes("/doctor/appointment") || false
                }
            ]
        }

        return [];
    }

    return (
        <header className='border-b bg-white/95 backdrop:blur-sm fixed top-0 left-0 z-5'>
            <div className='container mx-auto px-4 h-16 flex items-center justify-between'>
                {/* left side logo navigation */}
                <div className='flex items-center space-x-8'>
                    <Link href="/" className='flex items-center space-x-2'>
                        <div className='h-8 w-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center'>
                            <Stethoscope className='w-5 h-5 text-white' />
                        </div>
                        <div className='text-2xl font-bold bg-gradient-to-br from-blue-600 to-blue-800 bg-clip-text text-transparent'>
                            Medicare+
                        </div>
                    </Link>

                    {isAuthenticated && showDashboardNav && (
                        <nav className='hidden md:flex items-center space-x-6'>
                            {getDashboardNavigation().map((item) => (
                                <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center space-x-1 transition-colors ${item.active ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-600"}
                                `}>
                                    <item.icon className="w-4 h-4" />
                                    <span className='text-sm font-medium'>{item.lable}</span>
                                </Link>
                            ))}

                        </nav>
                    )}
                </div>
                {!isAuthenticated && !showDashboardNav ? (
                    <div className='flex items-center space-x-4'>
                        <Button variant="ghost" size="sm" className='relative'>
                            <Bell className='w-5 h-5'>
                                <Badge className='absolute -top-1 -right-1 w-5 h-5 text-xs bg-red-500 hover:bg-red-600'>4</Badge>
                            </Bell>
                        </Button>
                    </div>
                ) : (
                    <>
                    </>
                )}
            </div>
        </header>
    )
}

export default Header