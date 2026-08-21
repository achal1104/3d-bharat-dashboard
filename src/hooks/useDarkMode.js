"use client";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setDarkMode, toggleDarkMode } from "@/store/slices/uiSlice";

const STORAGE_KEY = "3dbharat_dark_mode";

export function useDarkMode() {
  const dispatch = useDispatch();
  const darkMode = useSelector((s) => s.ui.darkMode);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    dispatch(setDarkMode(stored ? stored === "true" : !!prefersDark));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    window.localStorage.setItem(STORAGE_KEY, String(darkMode));
  }, [darkMode]);

  return { darkMode, toggle: () => dispatch(toggleDarkMode()) };
}
