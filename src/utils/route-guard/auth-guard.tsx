import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";


interface AuthGuardProps {
  children: React.ReactNode;
}

interface DecodedToken {
  exp: number; // expiry timestamp
  [key: string]: any;
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const navigate = useNavigate();
  const [hasChecked, setHasChecked] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
     const decoded: DecodedToken = jwtDecode(token);
        const isExpired = decoded.exp * 1000 < Date.now();

        if (isExpired) {
          localStorage.clear();
          navigate("/", { replace: true });
        } else {
          if (window.location.pathname === "/") {
            navigate("/dashboard", { replace: true });
          }
        }
      } catch (error) {
        // Invalid token (malformed)
        localStorage.clear();
        navigate("/", { replace: true });
      }
    } else {
      navigate("/", { replace: true });
    }

    setHasChecked(true);
  }, [navigate]);

  if (!hasChecked) return null; // prevent flash before redirect

  return <>{children}</>;
};

export default AuthGuard;
