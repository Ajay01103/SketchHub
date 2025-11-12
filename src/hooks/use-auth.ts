import { useAuthActions } from "@convex-dev/auth/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import * as z from "zod/v4"

const signInSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password atleast 6 char").trim(),
})

const signUpSchema = z.object({
  firstName: z.string().min(2, "Too short name"),
  lastName: z.string().optional(),
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password atleast 6 char").trim(),
})

type SignInData = z.infer<typeof signInSchema>
type SignUpData = z.infer<typeof signUpSchema>

export const useAuth = () => {
  const { signIn, signOut } = useAuthActions()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const signInForm = useForm<SignInData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const signUpForm = useForm<SignUpData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
  })

  const handleSignIn = async (data: SignInData) => {
    setIsLoading(true)
    try {
      await signIn("password", {
        email: data.email,
        password: data.password,
        flow: "signIn",
      })

      router.push("/dashboard")
    } catch (error) {
      setIsLoading(false)
      // TODO: Toast maybe
      console.log(error)
      signInForm.setError("password", {
        message: "Invalid Password or email",
      })
    } finally {
      setIsLoading(false)
    }
    setIsLoading(false)
  }

  const handleSignUp = async (data: SignUpData) => {
    setIsLoading(true)
    try {
      await signIn("password", {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        password: data.password,
        flow: "signUp",
      })

      router.push("/dashboard")
    } catch (error) {
      setIsLoading(false)
      // TODO: Toast maybe
      console.log(error)
      signUpForm.setError("root", {
        message: "Failed to create account, Email may already exists",
      })
    } finally {
      setIsLoading(false)
    }
    setIsLoading(false)
  }

  const handleSignOut = async () => {
    try {
      await signOut()
      router.push("/sign-in")
    } catch (error) {
      console.error(error)
    }
  }

  return {
    signInForm,
    signUpForm,
    handleSignIn,
    handleSignUp,
    handleSignOut,
    isLoading,
  }
}
