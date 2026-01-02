export default function PhoneMock() {
  return (
    <div className="relative mx-auto h-[480px] w-[240px] rounded-[34px] bg-white card-shadow overflow-hidden border border-slate-100">
      <div className="absolute inset-x-8 top-4 h-4 rounded-full bg-slate-200" />
      <div className="mt-10 space-y-4 p-5">
        <div className="h-10 rounded-2xl bg-gradient-to-r from-primaryStart to-primaryEnd" />
        <div className="space-y-2">
          <div className="h-4 w-24 bg-slate-100 rounded-full" />
          <div className="h-4 w-32 bg-slate-100 rounded-full" />
        </div>
        <div className="space-y-2">
          <div className="h-14 rounded-xl bg-slate-50 border border-slate-100" />
          <div className="h-14 rounded-xl bg-slate-50 border border-slate-100" />
        </div>
        <div className="space-y-2">
          <div className="h-4 w-28 bg-slate-100 rounded-full" />
          <div className="h-4 w-20 bg-slate-100 rounded-full" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="h-10 rounded-lg bg-slate-100" />
          <div className="h-10 rounded-lg bg-slate-100" />
          <div className="h-10 rounded-lg bg-slate-100" />
        </div>
      </div>
    </div>
  );
}
