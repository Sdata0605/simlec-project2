import { useState, ReactNode } from 'react';
import { HamburgerMenu } from './HamburgerMenu';
import { BottomNav } from './BottomNav';
import { NoticeIconButton } from './NoticeIconButton';
import { NoticeModal } from './NoticeModal';
import { useNotices } from '@/hooks/useNotices';

interface MobileLayoutProps {
  children: ReactNode;
  title: string;
  showNoticeIcon?: boolean;
  showProfile?: boolean;
}

export const MobileLayout = ({
  children,
  title,
  showNoticeIcon = true,
  showProfile = false,
}: MobileLayoutProps) => {
  const [noticeModalOpen, setNoticeModalOpen] = useState(false);
  const { unreadCount } = useNotices();

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Sticky Header */}
      <div className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
        <div className="flex h-14 items-center justify-between px-4">
          <HamburgerMenu />
          <h1 className="text-xl font-semibold tracking-tight truncate max-w-[60%]">{title}</h1>
          {showNoticeIcon ? (
            <NoticeIconButton
              unreadCount={unreadCount}
              onClick={() => setNoticeModalOpen(true)}
            />
          ) : (
            <div className="w-10" />
          )}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-5 space-y-4">
        {children}
      </div>

      {/* Bottom Navigation */}
      <BottomNav />

      {/* Notice Modal */}
      <NoticeModal open={noticeModalOpen} onOpenChange={setNoticeModalOpen} />
    </div>
  );
};
