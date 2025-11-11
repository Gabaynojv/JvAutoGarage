import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function NewCarPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-headline font-bold">Add New Car</h1>
      <Card>
        <CardHeader>
          <CardTitle>New Car Form</CardTitle>
          <CardDescription>Fill in the details to add a new car to the inventory.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Car form will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
