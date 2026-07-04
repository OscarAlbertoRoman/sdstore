import { CouponsManager } from "@/components/admin/coupons-manager";
import { getAllCoupons } from "@/lib/data/coupons";

export default async function AdminCuponesPage() {
  const cupones = await getAllCoupons();
  return <CouponsManager cupones={cupones} />;
}
