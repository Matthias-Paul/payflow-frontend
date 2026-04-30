'use client';

import HeaderBox from "@/components/HeaderBox";
import RightSidebar from "@/components/RightSidebar";
import TotalBalanceBox from "@/components/TotalBalanceBox";
import { useSelector } from "react-redux";
import { RootState } from "@/app/redux/store";

const Home = () => {

    const { loggedInUser } = useSelector((state: RootState) => state.auth);
  return (
    <>
      <section className="home">
        <div className="home-content">
          <header className="home-header">
            <HeaderBox
              type="greeting"
              title="Wellcome"
              user={loggedInUser?.data?.firstName}
              subtext="Access and manage your account and transactions efficiently."
            />

            <TotalBalanceBox
              accounts={[]}
              totalBanks={3}
              totalCurrentBalance={1235.45}
            />
          </header>
          RECENT TRANSACTIONS
        </div>

        {/* Right sidebar */}
        <RightSidebar
          user={loggedInUser?.data}
          transactions={[]}
          banks={[{ currentBalance: 123.43 }, { currentBalance: 123.43 }]}
        />
      </section>
    </>
  );
}

export default Home
