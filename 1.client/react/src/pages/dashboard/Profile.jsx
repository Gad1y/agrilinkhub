import { useEffect, useState } from "react";
import { MapPinned, Save, UserRound } from "lucide-react";
import { getFarmerProfile, saveFarmerProfile, subscribeToFarmerData } from "../../utils/farmerStore";
import { getCurrentUser, updateCurrentUser } from "../../features/auth/services/authService";

const emptyProfile = { name: "", email: "", phone: "", district: "", sector: "", village: "", role: "farmer" };

function Profile() {
  const [profile, setProfile] = useState(() => ({ ...emptyProfile, ...getFarmerProfile() }));
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getCurrentUser()
      .then(({ user }) => {
        const [district = "", sector = "", village = ""] = (user.location || "").split(", ");
        const backendProfile = { ...user, name: user.name || user.full_name, district, sector, village };
        setProfile((current) => ({ ...current, ...backendProfile }));
        saveFarmerProfile(backendProfile);
      })
      .catch(() => {});

    return subscribeToFarmerData(() => setProfile((current) => ({ ...current, ...getFarmerProfile() })));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await updateCurrentUser({
        full_name: profile.name,
        phone: profile.phone,
        location: [profile.district, profile.sector, profile.village].filter(Boolean).join(", "),
      });
      saveFarmerProfile(profile);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2200);
    } catch {
      setSaved(false);
    }
  };

  return (
    <main className="min-h-full bg-slate-50">
      <section className="rounded-2xl bg-slate-900 px-5 py-8 text-white shadow-sm sm:px-8"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Farmer account</p><h1 className="mt-2 text-3xl font-bold">My profile</h1><p className="mt-2 text-slate-300">Keep your contact and farm location available to buyers.</p></section>
      <form onSubmit={handleSubmit} className="mt-6 max-w-3xl space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <label><span className="mb-2 block text-sm font-semibold text-slate-700">Full name</span><div className="relative"><UserRound className="absolute left-3 top-3 text-slate-400" size={18} /><input required name="name" value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} className="input-field pl-10" /></div></label>
          <label><span className="mb-2 block text-sm font-semibold text-slate-700">Email</span><input required type="email" name="email" value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} className="input-field" /></label>
          <label><span className="mb-2 block text-sm font-semibold text-slate-700">Phone number</span><input required type="tel" name="phone" value={profile.phone} onChange={(event) => setProfile({ ...profile, phone: event.target.value })} className="input-field" /></label>
          <label><span className="mb-2 block text-sm font-semibold text-slate-700">District</span><input required name="district" value={profile.district} onChange={(event) => setProfile({ ...profile, district: event.target.value })} className="input-field" /></label>
          <label><span className="mb-2 block text-sm font-semibold text-slate-700">Sector</span><input required name="sector" value={profile.sector} onChange={(event) => setProfile({ ...profile, sector: event.target.value })} className="input-field" /></label>
          <label><span className="mb-2 block text-sm font-semibold text-slate-700">Village</span><div className="relative"><MapPinned className="absolute left-3 top-3 text-slate-400" size={18} /><input required name="village" value={profile.village} onChange={(event) => setProfile({ ...profile, village: event.target.value })} className="input-field pl-10" /></div></label>
        </div>
        <div className="flex items-center gap-4"><button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800"><Save size={17} /> Save profile</button>{saved && <span className="text-sm font-semibold text-emerald-700">Profile saved</span>}</div>
      </form>
    </main>
  );
}

export default Profile;
