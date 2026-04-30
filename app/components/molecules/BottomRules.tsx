type Props = {
  company: string;
  text: string;
}

export default function BottomRules({ company, text }: Props) {
  return (
    <div className="w-full bg-[#020017] py-8 px-4 text-center text-white text-sm border-t border-white/10">
      <span>© <strong>{company}</strong> - {text}</span>
    </div>
  );
}
