import HeaderBox from "@/components/HeaderBox";
import RightSidebar from "@/components/RightSidebar";
import TotalBalanceBox from "@/components/TotalBalanceBox";

const Home = () => {

    const loggedInUser = { firstName: "Paul", lastName: "Matthias", email: "paulMatthias222@gmail.com"}
  return (
    <>
      <section className="home">
        <div className="home-content">
          <header className="home-header">
            <HeaderBox
              type="greeting"
              title="Wellcome"
              user={loggedInUser?.firstName}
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
          user={loggedInUser}
          transactions={[]}
          banks={[{ currentBalance: 123.43 }, { currentBalance: 123.43 }]}
        />
      </section>
    </>
  );
}

export default Home
