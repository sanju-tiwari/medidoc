import { getPendingDoctors, getPendingPayouts, getRejectDoctor, getVerifiedDoctors } from "@/action/verifyadmin";
import { TabsContent } from "@/components/ui/tabs";
import PendingDoctors from "./_component/pendingDoctors";
import VerifiedDoctors from "./_component/VerifiedDoctors";
import RejectedDoctor from "./_component/RejectedDoctor";
import { PendingPayouts } from "./_component/amount";

export default async function Adminpage(){
  
const [ PendingDoctorData , VerifiedDoctorData, RejectDoctorData , pendingPayoutsData ] = await Promise.all([
        getPendingDoctors(),
        getVerifiedDoctors(),
       getRejectDoctor(),
      getPendingPayouts(),
    ])
    return <>
         <TabsContent value="pending" className="border-none p-0">
        <PendingDoctors doctor={PendingDoctorData.doctors || []}/>
      </TabsContent>

      <TabsContent value="doctor" className="border-none p-0">
        <VerifiedDoctors doctor={VerifiedDoctorData.doctors || []}/>
      </TabsContent>

      <TabsContent value="rejected" className="border-none p-0">
        <RejectedDoctor doctor={RejectDoctorData.doctor || []}/>
      </TabsContent>
      
        <TabsContent value="payouts" className="border-none p-0">
        <PendingPayouts payouts={pendingPayoutsData.payouts || []} />
      </TabsContent>
     
    </>

}