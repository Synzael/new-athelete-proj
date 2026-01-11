"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

interface FormInput {
  firstName: string;
  lastName: string;
  primarySport: string;
  positions: string[];
  dateOfBirth?: string | null;
  bio?: string | null;
  profilePictureUrl?: string | null;
  hometown?: string | null;
  state?: string | null;
  highSchool?: string | null;
  college?: string | null;
  graduationYear?: number | null;
  heightInches?: number | null;
  weight?: number | null;
  phoneNumber?: string | null;
  socialMediaLinks: string[];
  isPublic: boolean;
}

const SPORTS = [
  "Football",
  "Basketball",
  "Baseball",
  "Soccer",
  "Volleyball",
  "Track & Field",
  "Swimming",
  "Tennis",
  "Golf",
  "Wrestling",
  "Lacrosse",
  "Hockey",
  "Softball",
  "Other",
];

export default function ProfileEditPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [hasProfile, setHasProfile] = useState<boolean | null>(null);
  const [athleteId, setAthleteId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormInput>({
    defaultValues: {
      firstName: "",
      lastName: "",
      primarySport: "",
      isPublic: true,
      positions: [],
      socialMediaLinks: [],
    },
  });

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await fetch("/api/athletes/me");
        const data = await response.json();

        if (data.hasProfile && data.athlete) {
          setHasProfile(true);
          setAthleteId(data.athlete.id);

          // Populate form with existing data
          const athlete = data.athlete;
          setValue("firstName", athlete.firstName);
          setValue("lastName", athlete.lastName);
          setValue("primarySport", athlete.primarySport);
          setValue("positions", athlete.positions || []);
          setValue("bio", athlete.bio || "");
          setValue("profilePictureUrl", athlete.profilePictureUrl || "");
          setValue("hometown", athlete.hometown || "");
          setValue("state", athlete.state || "");
          setValue("highSchool", athlete.highSchool || "");
          setValue("college", athlete.college || "");
          setValue("graduationYear", athlete.graduationYear || undefined);
          setValue("heightInches", athlete.heightInches || undefined);
          setValue("weight", athlete.weight || undefined);
          setValue("phoneNumber", athlete.phoneNumber || "");
          setValue("isPublic", athlete.isPublic);
        } else {
          setHasProfile(false);
        }
      } catch {
        setHasProfile(false);
      }
    }

    fetchProfile();
  }, [setValue]);

  const onSubmit = async (data: FormInput) => {
    setIsLoading(true);

    try {
      const url = hasProfile ? `/api/athletes/${athleteId}` : "/api/athletes";
      const method = hasProfile ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.error || "Failed to save profile");
        return;
      }

      toast.success(hasProfile ? "Profile updated!" : "Profile created!");
      router.push("/profile");
      router.refresh();
    } catch {
      toast.error("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  if (hasProfile === null) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          {hasProfile ? "Edit Profile" : "Create Your Profile"}
        </h1>
        <p className="text-muted-foreground mt-2">
          {hasProfile
            ? "Update your athlete profile information"
            : "Set up your athlete profile to get discovered"}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Your personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  {...register("firstName")}
                  disabled={isLoading}
                />
                {errors.firstName && (
                  <p className="text-sm text-red-500">{errors.firstName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  {...register("lastName")}
                  disabled={isLoading}
                />
                {errors.lastName && (
                  <p className="text-sm text-red-500">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                placeholder="Tell coaches and brands about yourself..."
                {...register("bio")}
                disabled={isLoading}
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="profilePictureUrl">Profile Picture URL</Label>
              <Input
                id="profilePictureUrl"
                placeholder="https://..."
                {...register("profilePictureUrl")}
                disabled={isLoading}
              />
            </div>
          </CardContent>
        </Card>

        {/* Sports Information */}
        <Card>
          <CardHeader>
            <CardTitle>Sports Information</CardTitle>
            <CardDescription>Your athletic background</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Primary Sport *</Label>
              <Select
                value={watch("primarySport")}
                onValueChange={(value) => setValue("primarySport", value)}
                disabled={isLoading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your sport" />
                </SelectTrigger>
                <SelectContent>
                  {SPORTS.map((sport) => (
                    <SelectItem key={sport} value={sport}>
                      {sport}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.primarySport && (
                <p className="text-sm text-red-500">{errors.primarySport.message}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="heightInches">Height (total inches)</Label>
                <Input
                  id="heightInches"
                  type="number"
                  placeholder="72"
                  {...register("heightInches", { valueAsNumber: true })}
                  disabled={isLoading}
                />
                <p className="text-xs text-muted-foreground">e.g., 72 for 6&apos;0&quot;</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight">Weight (lbs)</Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="180"
                  {...register("weight", { valueAsNumber: true })}
                  disabled={isLoading}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Location & School */}
        <Card>
          <CardHeader>
            <CardTitle>Location & School</CardTitle>
            <CardDescription>Where you&apos;re from and where you play</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="hometown">Hometown</Label>
                <Input
                  id="hometown"
                  placeholder="City"
                  {...register("hometown")}
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  placeholder="State"
                  {...register("state")}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="highSchool">High School</Label>
              <Input
                id="highSchool"
                placeholder="School name"
                {...register("highSchool")}
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="graduationYear">Graduation Year</Label>
              <Input
                id="graduationYear"
                type="number"
                placeholder="2025"
                {...register("graduationYear", { valueAsNumber: true })}
                disabled={isLoading}
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Privacy Settings</CardTitle>
            <CardDescription>Control who can see your profile</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Public Profile</p>
                <p className="text-sm text-muted-foreground">
                  Allow coaches and brands to discover your profile
                </p>
              </div>
              <Switch
                checked={watch("isPublic")}
                onCheckedChange={(checked) => setValue("isPublic", checked)}
                disabled={isLoading}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button type="submit" disabled={isLoading}>
            {isLoading
              ? "Saving..."
              : hasProfile
              ? "Save Changes"
              : "Create Profile"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={isLoading}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
