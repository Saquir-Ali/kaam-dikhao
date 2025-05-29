import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkLogin } from "../../features/authentication/authActions";
import { getUserSubmissions } from "../../features/submission/submissionActions";
import ActiveTemplates from "../components/Dashboard/ActiveTemplates";
import ExpiredTemplates from "../components/Dashboard/ExpiredTemplates";
import { getExpiredSubmissions } from "../../features/expiredSubmission/expiredSubmissionActions";
const Dashboard = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const userPurchased = user?.purchasedTemplates;

  const {
    data: expiredSubmissions,
    loading,
    error,
  } = useSelector((state) => state.expiredSubmissions);
  const { userSubmissions } = useSelector((state) => state.submission);

  useEffect(() => {
    dispatch(checkLogin());
    dispatch(getUserSubmissions());
    dispatch(getExpiredSubmissions());
  }, [dispatch]);
  useEffect(() => {
    refreshData();
  }, [dispatch]);

  const refreshData = () => {
    dispatch(getExpiredSubmissions());
    dispatch(getUserSubmissions());
  };

  if (!user || !user.purchasedTemplates) {
    return <p className="text-white">Loading...</p>;
  }

  return (
    <div className="p-6 space-y-8">
      <ActiveTemplates user={user} userSubmissions={userSubmissions} />
      <ExpiredTemplates
        expiredSubmissions={expiredSubmissions}
        loading={loading}
        error={error}
        user
        userPurchased={userPurchased}
        onRenewSuccess={refreshData}
      />
    </div>
  );
};

export default Dashboard;
