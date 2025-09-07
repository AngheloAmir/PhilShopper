import React, { useEffect, useState } from 'react'
import { Alert, StyleSheet, View, AppState, TextInput, Text } from 'react-native'
import  supabase         from '../lib/supabase';
import { Center } from './ui/center';
import { VStack } from './ui/vstack';
import { Heading } from './ui/heading';
import { Input, InputField, InputIcon, InputSlot } from './ui/input';
import { HStack } from './ui/hstack';

import { Checkbox, CheckboxIcon, CheckboxIndicator, CheckboxLabel } from './ui/checkbox';
import { Button, ButtonText } from './ui/button';

// Tells Supabase Auth to continuously refresh the session automatically if
// the app is in the foreground. When this is added, you will continue to receive
// `onAuthStateChange` events with the `TOKEN_REFRESHED` or `SIGNED_OUT` event
// if the user's session is terminated. This should only be registered once.
AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    supabase.auth.startAutoRefresh()
  } else {
    supabase.auth.stopAutoRefresh()
  }
})

export default function Auth() {
  const [email, setEmail]       = useState('test@test.com')
  const [password, setPassword] = useState('test@test.com')
  const [loading, setLoading]   = useState(false);
  const [isSignedin, setSignedIn] = useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  
  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session?.user) {
          setSignedIn(true);
        } else {
          setSignedIn(false);
        }
      }
    )
  
    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])
  
  async function signInWithEmail() {
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    })

    if (error) Alert.alert(error.message)
    setLoading(false)
  }

  async function signUpWithEmail() {
    setLoading(true)
    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email: email,
      password: password,
    })
    console.log( error )

    if (error) Alert.alert(error.message)
    if (!session) Alert.alert('Please check your inbox for email verification!')
    setLoading(false)
  }

  return(
  <Center className="flex-1 p-6">
        <VStack className="rounded-xl border border-outline-200 bg-background-0 p-6 w-full max-w-[336px]">
          <Text>Ypur are {isSignedin ? "Signed In" : "Not signed in"} </Text>

          <Heading>Log in</Heading>

          <Text className="mt-2">Login to start using gluestack</Text>

          <Text className="mt-4">Email</Text>
          <Input>
            <InputField type="text" placeholder="Enter your email" />
          </Input>

          <Text className="mt-6">Password</Text>
          <Input>
            <InputField
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
            />
            <InputSlot
              onPress={() => setShowPassword(!showPassword)}
              className="mr-3"
            >
              {/* <InputIcon as={showPassword ? EyeIcon : EyeOffIcon} /> */}
            </InputSlot>
          </Input>

          <HStack className="justify-between my-5">
            <Checkbox value={''} size="sm">
              <CheckboxIndicator>
                {/* <CheckboxIcon as={CheckIcon} /> */}
              </CheckboxIndicator>
              <CheckboxLabel>Remember me</CheckboxLabel>
            </Checkbox>

            <Button variant="link" size="sm">
              <ButtonText className="underline underline-offset-1">
                Forgot Password?
              </ButtonText>
            </Button>
          </HStack>

          <Button className="w-full" size="sm">
            <ButtonText>Log in</ButtonText>
          </Button>
        </VStack>
      </Center>
  );
  
}