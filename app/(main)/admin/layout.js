import { verifyAdmin } from "@/action/verifyadmin";
import { PageHeader } from "@/components/ui/page-header";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, Ban, CreditCard, ShieldCheck, Users } from "lucide-react";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Admin Settings - MediMeet",
  description: "Manage doctors, patients, and platform settings",
};

export default async function AdminLayout({ children }) {
   
    const isAdmin = await verifyAdmin()
     
    if(!isAdmin){
        redirect("/onboarding")
    }

    return (
        <div className=" container mx-auto py-8">
            <PageHeader icon={<ShieldCheck />} title="Admin Settings"/>
            <Tabs defaultValue="pending" className={`grid grid-cols-1 md:grid-cols-4 gap-6 `} >
                <TabsList className={`md:col-span-1  bg-muted/30 border h-14 md:h-50 flex sm:flex-row md:flex-col w-full p-2 md:p-1 rounded-md md:space-y-2 sm:space-x-2 md:space-x-0  `} >
                   <TabsTrigger value="pending" className='flex-1 md:flex md:items-center md:justify-center md:px-4 md:py-3 w-full'>
                    <AlertCircle className="h-4 w-4 mr-2 hidden md:inline" />
                    <span>Pending Verification</span>
                   </TabsTrigger>
                   <TabsTrigger value='doctor' className='flex-1 md:flex md:items-center md:justify-start md:px-4 md:py-3 w-full'>
                     <Users className="h-4 w-4 mr-2 hidden md:inline" />
                      <span>Doctors</span>
                   </TabsTrigger>
                      <TabsTrigger value='rejected' className='flex-1 md:flex md:items-center md:justify-start md:px-4 md:py-3 w-full'>
                     <Ban className="h-4 w-4 mr-2 hidden md:inline" />
                      <span>Suspend Doctor</span>
                   </TabsTrigger> 
                    <TabsTrigger
            value="payouts"
            className="flex-1 md:flex md:items-center md:justify-start md:px-4 md:py-3 w-full"
          >
            <CreditCard className="h-4 w-4 mr-2 hidden md:inline" />
            <span>Payouts</span>
                   </TabsTrigger>
                </TabsList>
            <div className="md:col-span-3">{children}</div>  
            </Tabs>       
        </div>
    )
 
}