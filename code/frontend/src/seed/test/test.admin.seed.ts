import { createAuthUser, signInAuthUser } from '../../services/auth.service';
import { createUserDoc } from '../../services/user.service';
import { adminsSeedData } from '../data/admins.seed';

export async function seedAdmins(): Promise<{ seeded: number; errors: string[] }> {
  const errors: string[] = [];
  let seeded = 0;

  for (const adminData of adminsSeedData) {
    try {
      try {
        // Create Firebase Auth user
        const firebaseUser = await createAuthUser(adminData.email, adminData.password);

        // Create Firestore user profile
        await createUserDoc(firebaseUser.uid, {
          email: adminData.email,
          name: adminData.name,
          phone: adminData.phone,
          role: adminData.role,
          isActive: adminData.isActive,
        });

        seeded++;
        console.log(`✅ Seeded admin: ${adminData.email} (${adminData.role})`);
      } catch (authError: unknown) {
        const errorWithCode = authError as { code?: string };
        if (errorWithCode?.code === 'auth/email-already-in-use') {
          console.log(`ℹ️ Admin ${adminData.email} already exists. Signing in for permissions...`);
          await signInAuthUser(adminData.email, adminData.password);
          console.log(`🔑 Signed in as admin: ${adminData.email}`);
        } else {
          throw authError;
        }
      }
    } catch (error) {
      const msg = `Failed to seed admin ${adminData.email}: ${error instanceof Error ? error.message : String(error)}`;
      errors.push(msg);
      console.error(`❌ ${msg}`);
    }
  }

  return { seeded, errors };
}
