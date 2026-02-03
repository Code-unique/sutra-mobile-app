// app/(home)/index.tsx
import { SignedIn, SignedOut, useUser } from '@clerk/clerk-expo';
import { Link } from 'expo-router';
import { Text, View, StyleSheet } from 'react-native';
import  SignOutButton  from '@/app/components/SignOutButton';

export default function HomePage() {
  const { user } = useUser();

  return (
    <View style={styles.container}>
      <SignedIn>
        <View style={styles.content}>
          <Text style={styles.welcome}>Welcome!</Text>
          <Text style={styles.email}>
            {user?.emailAddresses[0]?.emailAddress || 'User'}
          </Text>
          <Text style={styles.info}>
            You are successfully signed in with Clerk.
          </Text>
          <SignOutButton />
        </View>
      </SignedIn>
      
      <SignedOut>
        <View style={styles.content}>
          <Text style={styles.welcome}>Welcome to Clerk Expo Demo</Text>
          <Text style={styles.info}>Please sign in to continue</Text>
          <View style={styles.authButtons}>
            <Link href="/(auth)/sign-in" style={styles.authLink}>
              <Text style={styles.authLinkText}>Sign In</Text>
            </Link>
            <Link href="/(auth)/sign-up" style={[styles.authLink, styles.signUpLink]}>
              <Text style={styles.authLinkText}>Sign Up</Text>
            </Link>
          </View>
        </View>
      </SignedOut>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  welcome: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  email: {
    fontSize: 18,
    color: '#007AFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  info: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  authButtons: {
    flexDirection: 'row',
    gap: 15,
  },
  authLink: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
  },
  signUpLink: {
    backgroundColor: '#34C759',
  },
  authLinkText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});