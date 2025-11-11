"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import React from "react";

export default function EditCarClient({ params }: { params: { id: string } }) {
  const { id } = params;
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-headline font-bold">Edit Car (ID: {id})</h1>
       <Card>
        <CardHeader>
          <CardTitle>Edit Car Form</CardTitle>
          <CardDescription>Update the details of the car.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Car edit form will be here for car ID: {id}</p>
        </CardContent>
      </Card>
    </div>
  );
}
