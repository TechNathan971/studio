'use server';

import { z } from 'zod';
import clientPromise from '@/lib/mongodb';

const profileSchema = z.object({
  name: z.string().min(1, { message: 'Name is required' }),
  email: z.string().email({ message: 'Invalid email address' }),
});

export async function updateUserProfile(prevState: any, formData: FormData) {
  try {
    const validatedFields = profileSchema.safeParse({
      name: formData.get('name'),
      email: formData.get('email'),
    });

    if (!validatedFields.success) {
      return {
        message: 'Invalid form data',
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const { name, email } = validatedFields.data;

    // This is a simplified example. In a real app, you'd likely update
    // the user record based on their session or a unique ID.
    // For now, we'll just update or insert a document with a static ID.
    const client = await clientPromise;
    const db = client.db('atlas-simplified');
    const usersCollection = db.collection('users');

    await usersCollection.updateOne(
      { userId: 'static_user_id' }, // In a real app, this would be the logged-in user's ID
      { $set: { name, email, updatedAt: new Date() } },
      { upsert: true }
    );
    
    return {
      message: 'Profile updated successfully!',
    };

  } catch (error) {
    console.error('Failed to update profile:', error);
    return {
      message: 'An unexpected error occurred. Please try again.',
    };
  }
}
