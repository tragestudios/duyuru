import Navbar from './Navbar';

interface AnnouncementHeaderProps {
  onMenuClick: (action: string) => void;
}

export default function AnnouncementHeader({ onMenuClick }: AnnouncementHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-[#384150] to-[#4a5568] text-white">
      <Navbar onMenuClick={onMenuClick} currentPage="duyurular" />
    </div>
  );
}
