
import { useEffect } from "react";
// import { useOrderStore } from "@/store/order.store";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useOrderStore } from "@/store/useOrderStore";
import { RecentOrdersShimmer } from "../Shimmer";
import { useNavigate } from "react-router-dom";
import { truncated } from "@/utlils/formateDate";

const statusConfig = {
  delivered: {
    label: "Delivered",
    className: "bg-success/10 text-success border-success/20 hover:bg-success/20",
  },
  active: {
    label: "active",
    className: "bg-success/10 text-success border-success/20 hover:bg-success/20",
  },
  cancelled: {
    label: "Cancelled",
    className:
      "bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20",
  },
  onDelivery: {
    label: "On Delivery",
    className: "bg-warning/10 text-warning border-warning/20 hover:bg-warning/20",
  },
  pending: {
    label: "Pending",
    className: "bg-gray-200 text-gray-700 border-gray-300",
  },
  outForDelivery: {
    label: "OutForDelivery",
    className: "bg-indigo-100 text-indigo-700"
  },

  preparing: {
    label: "Preparing",
    className: "bg-yellow-100 text-yellow-700"
  },
  readyForDelivery: {
    label: "ReadyForDelivery",
    className: "bg-cyan-100 text-cyan-700"
  },

  arrived: {
    label: "Arrived",
    className: "bg-blue-100 text-blue-700"
  },
  confirmed: {
    label: "Confirmed",
    className: "bg-[#fff]  border "
  }


};
export default function RecentOrders() {
  const {
    orders,
    fetchOrders,
    loading,
    pageNumber,
    totalPages,
    nextPage,
    prevPage,
  } = useOrderStore();

  useEffect(() => {
    fetchOrders({ pageNumber: 1, pageSize: 3 });
  }, []);

  const sortedOrders = [...orders].sort((a, b) => {
    const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;

    return dateB - dateA;
  });

  const navigate = useNavigate();
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Recent Orders</h2>

        {/* <Button variant="ghost" size="sm" className="text-primary">
          View All
        </Button> */}
      </div>

      {loading ? (
        <div className="py-10 text-center text-muted-foreground">
          <RecentOrdersShimmer />
        </div>
      ) : sortedOrders.length === 0 ? (
        <div className="py-10 text-center text-muted-foreground">
          No orders found.
        </div>
      ) : (
        <div className="overflow-x-auto w-full">

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>O.Time</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {sortedOrders.map((order, index) => {
                const statusKey = order.status?.toLowerCase() || "pending";

                return (
                  <TableRow onClick={() => navigate(`/orders/${order.id}`)}
                    key={`${order.id}-${index}`}>
                    <TableCell className="text-[10px] md:text-[12px]">{order.order_ID}</TableCell>

                    <TableCell className="text-[10px] md:text-[12px]">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                        : "--"}
                    </TableCell>

                    <TableCell className=" whitespace-nowrap text-[10px] md:text-[12px]">
                      {truncated(order.deliveryAddress?.addressLine1 ||
                        order.customer?.addresses?.[0]?.addressLine1 ||
                        "No address")}
                    </TableCell>

                    <TableCell className="text-[10px] md:text-[10px]">
                      <Badge
                        variant="outline"
                        className={statusConfig[statusKey]?.className}
                      >
                        {statusConfig[statusKey]?.label}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4">
            <Button
              variant="outline"
              size="sm"
              disabled={pageNumber <= 1}
              onClick={prevPage}
            >
              Previous
            </Button>

            <span className="text-sm text-muted-foreground">
              Page {pageNumber} of {totalPages}
            </span>

            <Button
              variant="outline"
              size="sm"
              disabled={pageNumber >= totalPages}
              onClick={nextPage}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
