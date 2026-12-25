"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMe, login, logout, signup } from "@/lib/api/auth.api";
import { uploadAvatar } from "@/lib/api/profile.api";
import { queryKeys } from "./queryKeys";
import { signOut } from "next-auth/react";
export function useMe() {
  return useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: ({ signal }) => getMe(signal),
    staleTime: 60_000,
  });
}
export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (v: { email: string; password: string }) =>
      login(v.email, v.password),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.me }),
  });
}
// useSignup: same shape. useLogout: onSuccess clears everything:
export function useSignup() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (v: { name: string; email: string; password: string }) =>
      signup(v.name, v.email, v.password),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.me }),
  });
}
export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      // Auth.js first: it needs its csrf cookie to accept signout.
      await signOut({ redirect: false });
      await logout(); // clears the app session + any leftover auth cookies
    },
    onSuccess: () => {
      queryClient.setQueryData(queryKeys.auth.me, null);
      queryClient.removeQueries({ queryKey: queryKeys.posts.all });
    },
  });
}
export function useUploadAvatar() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => uploadAvatar(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
      // Author photo appears on every post card:
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.all });
    },
  });
}
