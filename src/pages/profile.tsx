import { Helmet } from "react-helmet-async";
import { CONFIG } from "src/config-global";
import { ProfileForm } from "src/sections/profile/view";


export default function ProfilePage() {
    return (
        <>
            <Helmet>
                <title> {`Profile - ${CONFIG.appName}`}</title>
            </Helmet>
            <ProfileForm />
        </>
    );
}