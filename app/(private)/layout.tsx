import Navbar from "../_components/common/navbar";

const PrivateLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main>{children}</main>
        </div>
    );
}

export default PrivateLayout;