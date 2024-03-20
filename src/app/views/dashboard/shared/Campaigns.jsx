import Box from "@mui/material/Box";
import { Small } from "app/components/Typography";
import { MatxProgressBar, SimpleCard } from "app/components";

export default function Campaigns() {
  return (
    <Box>
      <SimpleCard title="">
        <Small color="text.secondary">Master Card</Small>
        <MatxProgressBar value={75} color="primary" text="Sucessful (102k)" />
        <MatxProgressBar value={45} color="secondary" text="Failed (40k)" />

        <Small color="text.secondary" display="block" pt={4}>
          Visa
        </Small>
        <MatxProgressBar value={75} color="primary" text="Sucessful (102k)" />
        <MatxProgressBar value={45} color="secondary" text="Failed (40k)" />

        <Small color="text.secondary" display="block" pt={4}>
          Verve
        </Small>
        <MatxProgressBar value={75} color="primary" text="Sucessful (102k)" />
        <MatxProgressBar value={45} color="secondary" text="Failed (40k)" />
      </SimpleCard>
    </Box>
  );
}
