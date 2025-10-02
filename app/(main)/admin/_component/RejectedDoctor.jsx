"use client"

import { updateDoctorActiveStatus } from '@/action/verifyadmin';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import useFetch from '@/hook/page';
import { Ban, Check, Loader2, Search, User } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';

function VerifiedDoctors({doctor}){
  const [searchTerm, setSearchTerm] = useState("");
  const [targetDoctor, setTargetDoctor] = useState(null);
  const [actionType, setActionType] = useState(null);

  console.log("suspend doctor" , doctor )
  
   const {
    loading,
    data,
    fn: submitStatusUpdate,
  } = useFetch(updateDoctorActiveStatus);

const filterDoctor = doctor.filter((doctor)=>{
    const query = searchTerm.toLowerCase()
    return (
      doctor.name.toLowerCase().includes(query) ||
      doctor.specialty.toLowerCase().includes(query) ||
      doctor.email.toLowerCase().includes(query)
    )
  })

  const handleUnrejected = async(doctorId , status)=>{
    if(loading) return

    const formData = new FormData()
    formData.append("doctorId", doctorId);
    formData.append("status", status);

    await submitStatusUpdate(formData);
  }

   
  return (
    <div>
      <Card className='bg-muted/20 border-emerald-900/20'>
         <CardHeader>
          <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
            <div>
              <CardTitle className="text-xl font-bold text-white">
                Manage Doctors
              </CardTitle>
              <CardDescription>
                View and manage all suspend doctors
              </CardDescription>
            </div>
            <div className='relative flex  w-full md:w-64 '>
            <Search className="absolute left-2.5 top-1 h-4 w-4 text-muted-foreground" />  
            <input placeholder="Search doctors..."
                className="pl-8 bg-background border-emerald-900/20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
          </div>
         </CardHeader>

         <CardContent>
          {filterDoctor.length === 0 ? ( <div className="text-center py-8 text-muted-foreground">
              {searchTerm
                ? "No doctors match your search criteria."
                : "No suspend doctors available."}
            </div>) :(
              <div className='space-y-4' >
               {filterDoctor.map((doctor)=>{
                const isSuspended = doctor.VerificationStatus === "REJECTED"
                return (
                  <Card className="bg-background  border-emerald-900/20 hover:border-emerald-700/30 transition-all " >
                      <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="bg-muted/20 rounded-full p-2">
                            <User className="h-5 w-5 text-emerald-400" />
                          </div>
                          <div>
                            <h3 className="font-medium text-white">
                              {doctor.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {doctor.specialty} • {doctor.experience} years
                              experience
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                              {doctor.email}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 self-end md:self-auto">
                            <>
                              <Badge
                                variant="outline"
                                className="bg-emerald-900/20 border-emerald-900/30 text-red-400"
                              >
                                Active
                              </Badge>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleUnrejected(doctor.id, "VERIFIED" )}
                                disabled={loading}
                                className="border-red-900/30 hover:bg-red-900/10 text-green-400"
                              >
                                {loading && targetDoctor?.id === doctor.id ? (
                                  <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                                ) : (
                                  <Ban className="h-4 w-4 mr-1" />
                                )}
                                Unrejected
                              </Button>
                            </>
                        </div>
                      </div>
                    </CardContent>       
                  </Card>
                )
               })}
              </div>
            ) }
         </CardContent>
      </Card>
    </div>
  )
}
export default VerifiedDoctors
