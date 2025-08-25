'use client';

import { usePathname } from 'next/navigation';
import { useAppContext } from "@/context/AppContext";
import Icon from "@/components/atoms/Icon";
import { itemVariants } from '../AuthCard';
import { motion } from 'framer-motion';

// import { FaGoogle } from "react-icons/fa"; // from Font Awesome
import { FcGoogle } from "react-icons/fc";
import {BACKEND_CORE_API_BASE_URL} from "@/lib/constants"; // from Flat Color Icons (multicolor)
// import { SiGoogle } from "react-icons/si"; // from Simple Icons


const SocialLogins = () => {
    const { t } = useAppContext();
    const pathname = usePathname();
    const isLogin = pathname.includes('/login');
    const titleKey = isLogin ? 'auth.orSignInWith' : 'auth.orSignUpWith';

    const socialPlatforms = [
        { name: 'GitHub', icon: 'Github', href: BACKEND_CORE_API_BASE_URL + '/oauth2/authorize/github' },
        { name: 'Google', icon: 'Google', href: BACKEND_CORE_API_BASE_URL + '/oauth2/authorize/google' },
        { name: 'LinkedIn', icon: 'Linkedin', href: BACKEND_CORE_API_BASE_URL + '/oauth2/authorize/linkedin' },
    ];

    return (
        <motion.div variants={itemVariants}>
            <div className="relative flex items-center my-4">
                <div className="flex-grow border-t border-border"></div>
                <span className="flex-shrink mx-4 text-xs text-muted-foreground">{t(titleKey)}</span>
                <div className="flex-grow border-t border-border"></div>
            </div>
            <div className="grid grid-cols-3 gap-3">
                {socialPlatforms.map(platform => (
                    <a
                        key={platform.name}
                        href={`${platform.href}`}
                        className="btn-secondary flex items-center justify-center !p-3"
                        aria-label={`${t('auth.signInWith')} ${platform.name}`}
                    >
                        {platform.icon === 'Google' ? (
                            <FcGoogle size={24} />
                        ) : (
                            <Icon name={platform.icon as any} className="w-5 h-5" />
                        )}
                    </a>
                ))}
            </div>
        </motion.div>
    );
};

export default SocialLogins;