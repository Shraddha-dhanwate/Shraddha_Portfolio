import { useCallback, useEffect, useState } from "react";
import { getProfile } from "../services/profile.service.js";
import { defaultPortfolioData } from "../data/portfolioData.js";

const useProfile = () => {
  const [profile, setProfile] = useState(defaultPortfolioData.profile);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  const refetch = useCallback(() => {
    setLoading(true);
    setError("");
    setReloadCount((count) => count + 1);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadProfile = async () => {
      try {
        const response = await getProfile();

        if (!isMounted) return;

        if (response.success && response.data) {
          setProfile(response.data);
          setError("");
        } else {
          setProfile(defaultPortfolioData.profile);
        }
      } catch (err) {
        if (!isMounted) return;

        console.warn("Using default profile data (API unavailable):", err.message);
        setProfile(defaultPortfolioData.profile);
        setError("");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, [reloadCount]);

  return {
    profile,
    loading,
    error,
    refetch,
  };
};

export default useProfile;
