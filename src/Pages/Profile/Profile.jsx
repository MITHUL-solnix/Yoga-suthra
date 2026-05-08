
import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../Providers/AuthProvider";
import swal from "sweetalert";

const Profile = () => {
    const { user, updateUserPassword, logIn } = useContext(AuthContext);

    // Profile State
    const [profileData, setProfileData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        phone_number: "",
        address: "",
        zip: ""
    });
    const [profileLoading, setProfileLoading] = useState(false);

    // Password State
    const [passwords, setPasswords] = useState({
        old: "",
        new: "",
        confirm: ""
    });
    const [showPassword, setShowPassword] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false);

    // Fetch Profile Data
    useEffect(() => {
        if (user) {
            fetchUserProfile();
        }
    }, [user]);

    const fetchUserProfile = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch("http://localhost:4242/api/auth/me", {
                headers: { "Authorization": `Bearer ${token}` }
            });
            const { user: data } = await res.json();

            if (data) {
                setProfileData({
                    first_name: data.first_name || "",
                    last_name: data.last_name || "",
                    email: data.email || user.email || "",
                    phone_number: data.phone_number || "",
                    address: data.address || "",
                    zip: data.zip || ""
                });
            } else {
                setProfileData(prev => ({ ...prev, email: user.email || "" }));
            }
        } catch (error) {
            console.error("Error fetching profile:", error);
        }
    };

    const handleProfileChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setProfileLoading(true);
        try {
            const token = localStorage.getItem("token");
            const res = await fetch("http://localhost:4242/api/auth/profile", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    first_name: profileData.first_name,
                    last_name: profileData.last_name,
                    phone_number: profileData.phone_number,
                    address: profileData.address,
                    zip: profileData.zip
                })
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to update profile");

            swal("Success", "Profile updated successfully!", "success");
        } catch (error) {
            console.error(error);
            swal("Error", error.message || "Failed to update profile", "error");
        } finally {
            setProfileLoading(false);
        }
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        if (passwords.new !== passwords.confirm) {
            swal("Error", "Passwords do not match!", "error");
            return;
        }
        if (passwords.new.length < 6) {
            swal("Error", "Password should be at least 6 characters!", "error");
            return;
        }

        setPasswordLoading(true);

        try {
            // Verify Old Password
            if (passwords.old) {
                await logIn(user.email, passwords.old);
            }

            // Update Password
            await updateUserPassword(passwords.new);
            swal("Success", "Password updated successfully!", "success");
            setPasswords({ old: "", new: "", confirm: "" });

        } catch (error) {
            console.error(error);
            // Handle specific errors
            if (error.message.includes("Invalid login credentials")) {
                swal("Error", "Incorrect old password", "error");
            } else {
                swal("Error", error.message, "error");
            }
        } finally {
            setPasswordLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Profile Header (Avatar) */}
                <div className="bg-white rounded-3xl shadow-xl p-8 border border-neutral-100 flex flex-col items-center">
                    <div className="avatar online mb-4">
                        <div className="w-24 h-24 squircle ring ring-brand ring-offset-base-100 ring-offset-2">
                            <img
                                src={user?.photoURL || "https://i.ibb.co/2vkJbGD/images.png"}
                                alt="User Profile"
                            />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-neutral-900 mb-1">
                        {profileData.first_name ? `${profileData.first_name} ${profileData.last_name}` : (user?.displayName || "User Name")}
                    </h1>
                    <p className="text-neutral-500">{user?.email}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Profile Details Form */}
                    <div className="bg-white rounded-3xl shadow-xl p-8 border border-neutral-100">
                        <h2 className="text-xl font-bold text-neutral-800 mb-6">Personal Details</h2>
                        <form onSubmit={handleUpdateProfile} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-neutral-700 mb-1">First Name</label>
                                    <input
                                        type="text"
                                        name="first_name"
                                        value={profileData.first_name}
                                        onChange={handleProfileChange}
                                        className="input input-bordered w-full rounded-xl focus:ring-brand focus:border-brand"
                                        placeholder="First Name"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-neutral-700 mb-1">Last Name</label>
                                    <input
                                        type="text"
                                        name="last_name"
                                        value={profileData.last_name}
                                        onChange={handleProfileChange}
                                        className="input input-bordered w-full rounded-xl focus:ring-brand focus:border-brand"
                                        placeholder="Last Name"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-1">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={profileData.email}
                                    onChange={handleProfileChange}
                                    className="input input-bordered w-full rounded-xl focus:ring-brand focus:border-brand"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone_number"
                                    value={profileData.phone_number}
                                    onChange={handleProfileChange}
                                    className="input input-bordered w-full rounded-xl focus:ring-brand focus:border-brand"
                                    placeholder="+91 ...."
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-neutral-700 mb-1">Address</label>
                                    <input
                                        type="text"
                                        name="address"
                                        value={profileData.address}
                                        onChange={handleProfileChange}
                                        className="input input-bordered w-full rounded-xl focus:ring-brand focus:border-brand"
                                        placeholder="Street Address"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-neutral-700 mb-1">Zip Code</label>
                                    <input
                                        type="text"
                                        name="zip"
                                        value={profileData.zip}
                                        onChange={handleProfileChange}
                                        className="input input-bordered w-full rounded-xl focus:ring-brand focus:border-brand"
                                        placeholder="Zip"
                                    />
                                </div>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={profileLoading}
                                    className="w-full py-3 px-6 rounded-2xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20"
                                >
                                    {profileLoading ? "Updating..." : "Update Profile"}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Change Password Form */}
                    <div className="bg-white rounded-3xl shadow-xl p-8 border border-neutral-100 h-fit">
                        <h2 className="text-xl font-bold text-neutral-800 mb-6">Security</h2>
                        <form onSubmit={handleUpdatePassword} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-1">Old Password</label>
                                <input
                                    id="current-password"
                                    name="current-password"
                                    type={showPassword ? "text" : "password"}
                                    value={passwords.old}
                                    onChange={(e) => setPasswords({ ...passwords, old: e.target.value })}
                                    className="input input-bordered w-full rounded-xl focus:ring-brand focus:border-brand"
                                    placeholder="Enter old password"
                                    autoComplete="current-password"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-1">New Password</label>
                                <input
                                    id="new-password"
                                    name="new-password"
                                    type={showPassword ? "text" : "password"}
                                    value={passwords.new}
                                    onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                                    className="input input-bordered w-full rounded-xl focus:ring-brand focus:border-brand"
                                    placeholder="Enter new password"
                                    autoComplete="new-password"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-neutral-700 mb-1">Confirm Password</label>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={passwords.confirm}
                                    onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                                    className="input input-bordered w-full rounded-xl focus:ring-brand focus:border-brand"
                                    placeholder="Confirm new password"
                                    autoComplete="new-password"
                                    required
                                />
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="show-password"
                                    checked={showPassword}
                                    onChange={(e) => setShowPassword(e.target.checked)}
                                    className="checkbox checkbox-sm checkbox-primary mr-2"
                                />
                                <label htmlFor="show-password" class="text-sm text-neutral-600 cursor-pointer">Show Passwords</label>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={passwordLoading}
                                    className="w-full py-3 px-6 rounded-2xl font-bold text-white bg-brand hover:bg-brand-dark transition-all shadow-lg shadow-brand/20"
                                >
                                    {passwordLoading ? "Updating..." : "Change Password"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Profile;
