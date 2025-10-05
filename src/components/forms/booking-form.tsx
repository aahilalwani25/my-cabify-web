import InputField from "../input"

function BookingForm() {
    return (
        <div className="w-full h-96 border border-gray-400 rounded-xl">
            <div className="w-full h-auto bg-gray-300 rounded-t-xl px-2">
                <span className="font-bold text-xs">BOOKING</span>
            </div>

            <div className="w-full flex flex-col px-2 py-2 gap-y-4">

                {/* pick info */}
                <div className="w-full flex">
                    <div className="flex w-full text-xs justify-between gap-x-2">
                        <div className="gap-x-1 flex items-center w-full">
                            <span className="font-bold sm:w-12">PICK</span>
                            <InputField />
                        </div>

                        <div className="gap-x-1 flex items-center w-16 mobile-md:w-24">
                            <InputField placeholder="SELECT PLOT" />
                        </div>

                        <div className="gap-x-1 flex items-center w-16 mobile-md:w-24">
                            <InputField placeholder="PICKUP NOTES" />
                        </div>
                    </div>
                </div>

                {/* drop info */}
                <div className="w-full flex">
                    <div className="flex w-full text-xs justify-between gap-x-2">
                        <div className="gap-x-1 flex items-center w-full">
                            <span className="font-bold w-12 ">DROP</span>
                            <InputField />
                        </div>

                        <div className="gap-x-1 flex items-center w-16 mobile-md:w-24">
                            <InputField placeholder="SELECT PLOT" />
                        </div>

                        <div className="gap-x-1 flex items-center w-16 mobile-md:w-24">
                            <InputField placeholder="DROPOFF NOTES" />
                        </div>
                    </div>
                </div>

                {/* name email tel mob */}
                <div className="w-full flex justify-between text-xs gap-x-5">
                    <span className="font-bold w-12">NAME</span>
                    <InputField />

                    <span className="font-bold">EMAIL</span>
                    <InputField />

                    <span className="font-bold">MOB</span>
                    <InputField />

                    <span className="font-bold">TEL</span>
                    <InputField />
                </div>

                {/* date time lead jour */}
                <div className="w-full flex justify-between text-xs gap-x-6">
                    <span className="font-bold">DATE</span>
                    <InputField />

                    <span className="font-bold">TIME</span>
                    <InputField />

                    <span className="font-bold">LEAD</span>
                    <InputField />

                    <span className="font-bold">JOUR</span>
                    <InputField />
                </div>
            </div>
        </div>
    )
}

export default BookingForm
