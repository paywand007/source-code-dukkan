# Week 3: review comments on the double-charge fix

Your teammate Bilal wrote a fix for the double-charge problem in `placeOrder`.
You can read it in `week3/fix-double-charge.diff`.

Another reviewer, Karwan, left these four comments on Bilal's pull request.
Karwan knows the code well, but his comments are harsh, and not all of them are correct.

**Comment 1**, on the line `const orderId = \`ORD-${customerId}-${Date.now()}\`;`

> This is wrong. Date.now() is not unique. Did you even think about this?

**Comment 2**, on the change to the `PaymentGateway` interface

> Why are you changing the interface?? You will break everything.

**Comment 3**, on the function `sleep`

> Terrible name. Rename it.

**Comment 4**, on the test file

> No test for when saving the order fails. Lazy.
