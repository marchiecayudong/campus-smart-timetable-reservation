-- Fix 1: Restrict profile visibility
-- Drop the overly permissive policy
DROP POLICY IF EXISTS "Users can view all profiles" ON public.profiles;

-- Create a controlled visibility policy
-- Staff/Admin can see all profiles, students only their own
CREATE POLICY "Controlled profile visibility"
ON public.profiles
FOR SELECT
USING (
  auth.uid() = id OR
  has_role(auth.uid(), 'staff'::app_role) OR
  has_role(auth.uid(), 'admin'::app_role)
);

-- Fix 2: Add DELETE policies for reservations
-- Allow students to delete their own pending reservations
CREATE POLICY "Students can delete own pending reservations"
ON public.equipment_reservations
FOR DELETE
USING (
  auth.uid() = student_id AND
  has_role(auth.uid(), 'student'::app_role) AND
  status = 'pending'
);

-- Allow staff and admins to delete any reservation
CREATE POLICY "Staff can delete any reservation"
ON public.equipment_reservations
FOR DELETE
USING (
  has_role(auth.uid(), 'staff'::app_role) OR
  has_role(auth.uid(), 'admin'::app_role)
);