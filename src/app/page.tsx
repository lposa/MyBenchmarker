import {VerdictBadge} from "@/components/VerdictBadge/VerdictBadge";

export default function Home() {
  return (
    <div>
      <main>
          <VerdictBadge recommendation={true}/>
          <VerdictBadge recommendation={true} onDark={true}/>
      </main>
    </div>
  );
}
