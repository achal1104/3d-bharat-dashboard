"use client";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { hydrate } from "@/store/slices/interestsSlice";

export default function InterestsHydrator() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(hydrate());
  }, [dispatch]);
  return null;
}
