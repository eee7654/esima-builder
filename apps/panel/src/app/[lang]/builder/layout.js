import "@/app/[lang]/(panel)/style.css";
import { AntdRegistry } from '@ant-design/nextjs-registry';
import AntConfigProvider from '@/components/providers/ant-config-provider';
import { AppHydrator } from '@/components/providers/app-hydrator';
import { getDictionary } from '@/lib/dictionary';

export default async function BuilderLayout({ children, params }) {
  const { lang } = await params;
  const dir = lang === 'fa' ? 'rtl' : 'ltr';
  const dict = await getDictionary(lang);
  return (
    <div className="builder-wrapper min-h-screen flex">
      <AppHydrator
        lang={lang}
        dir={dir}
        dict={dict}
      >
        <AntdRegistry>
          <AntConfigProvider lang={lang} dir={dir}>
            {children}
          </AntConfigProvider>
        </AntdRegistry>
      </AppHydrator>
    </div>
  );
}