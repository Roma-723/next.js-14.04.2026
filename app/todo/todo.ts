"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const API = "http://37.27.29.18:8001";

export const UseTodo = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["todos"],
    queryFn: async () => {
      const res = await fetch(`${API}/api/to-dos`);
      return res.json();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`${API}/api/to-dos?id=${id}`, {
        method: "DELETE",
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const addMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const res = await fetch(`${API}/api/to-dos`, {
        method: "POST",
        body: formData,
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const editMutation = useMutation({
    mutationFn: async (user: { id: number; name: string; description: string }) => {
      const res = await fetch(`${API}/api/to-dos`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const checkMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`${API}/completed?id=${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const deleteUser = (id: number) => {
    deleteMutation.mutate(id);
  };

  const AddUser = (formData: FormData) => {
    addMutation.mutate(formData);
  };

  const editUser = (user: { id: number; name: string; description: string }) => {
    editMutation.mutate(user);
  };

  const checkUser = (id: number) => {
    checkMutation.mutate(id);
  };

  return {
    data: query.data,
    isLoading: query.isLoading,
    error: query.error,
    deleteUser,
    AddUser,
    editUser,
    checkUser,
  };
};