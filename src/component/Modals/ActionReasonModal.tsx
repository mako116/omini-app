import React, { useState, useEffect } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "../../component/ui/dialog";
import { Button } from "../../component/ui/button";
import { Textarea } from "../../component/ui/textarea";

export type ActionType = "Suspend" | "Decline";

interface ActionReasonModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (reason: string) => void;
    actionType: ActionType;
    loading?: boolean;
}

export const ActionReasonModal: React.FC<ActionReasonModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    actionType,
    loading
}) => {
    const [reason, setReason] = useState("");

    // Reset reason when modal opens/closes
    useEffect(() => {
        if (!isOpen) {
            setReason("");
        }
    }, [isOpen]);

    const handleConfirm = () => {
        if (!reason.trim()) return;
        onConfirm(reason);
    };

    const actionStyles = {
        Suspend: {
            title: "Suspend Business",
            label: "Suspension Reason",
            buttonText: loading ? "Suspending..." : "Send",
            buttonBg: "bg-[#E74C3C] hover:bg-[#c0392b]",
            description: "Please provide a reason for suspending this business profile. This information may be shared with the business owner."
        },
        Decline: {
            title: "Decline Business",
            label: "Rejection Reason",
            buttonText: loading ? "Declining..." : "Send",
            buttonBg: "bg-[#E74C3C] hover:bg-[#c0392b]",
            description: "Please provide a reason for declining this business profile. This information will be sent to the business owner."
        }
    };

    const currentStyle = actionStyles[actionType];

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-[500px] bg-white p-6 rounded-[20px]">

                <DialogHeader className="mb-4">
                    <DialogTitle className="text-2xl font-bold text-[#121212]">{currentStyle.title}</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-4 py-2">
                    <p className="text-sm text-[#666666]">
                        {currentStyle.description}
                    </p>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                            {currentStyle.label}
                        </label>
                        <Textarea
                            placeholder="Type reason here..."
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            className="min-h-[120px] rounded-[12px] border-[#E3E3E3] resize-none focus-visible:ring-[#008ACB] p-4 text-sm"
                        />
                    </div>
                </div>
                <DialogFooter className="mt-6 flex flex-row justify-end gap-3 sm:gap-3">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        disabled={loading}
                        className="h-[48px] cursor-pointer px-8 rounded-[10px] border-[#E3E3E3] text-gray-600 hover:bg-gray-50 flex-1 sm:flex-none"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleConfirm}
                        disabled={loading || !reason.trim()}
                        className={`h-[48px] cursor-pointer px-8 rounded-[10px] text-white font-medium flex-1 sm:flex-none ${currentStyle.buttonBg}`}
                    >
                        {currentStyle.buttonText}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
