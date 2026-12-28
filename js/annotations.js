/* LMS Annotations - standalone annotation editor.
   Drop-in pen / highlighter / shapes / text / emoji / laser / magnifier
   editor extracted from a production LMS library reader.
   Usage: see README.md. Public API: window.LMSAnnotations. */
(function () {
'use strict';
var __annConfig = { getPageKey: null, emojiDataUrl: 'emoji-data.json', storagePrefix: 'ann-editor-', container: null };
const LIBRARY_FLUENT_ICONS = {
  pen: "<path d=\"M14.7508 16.5003C16.0594 16.5003 16.569 17.0828 16.9561 18.3746L17.024 18.6118C17.2065 19.2691 17.3156 19.466 17.5366 19.5571C17.7957 19.6639 17.9685 19.6487 18.24 19.5091L18.387 19.4268C18.4398 19.395 18.4974 19.3584 18.5626 19.3154L19.2258 18.864C19.8417 18.4589 20.3951 18.1911 21.0689 18.0227C21.4708 17.9222 21.878 18.1666 21.9784 18.5684C22.0789 18.9702 21.8346 19.3774 21.4327 19.4779C21.0257 19.5797 20.6745 19.7337 20.2874 19.9673L19.9888 20.1581L19.5098 20.4861C19.28 20.6424 19.1066 20.7502 18.9259 20.8431C18.283 21.1736 17.656 21.2287 16.965 20.9439C16.2202 20.637 15.9199 20.164 15.6387 19.2223L15.4829 18.6805C15.3016 18.0911 15.178 18.0003 14.7508 18.0003C14.4415 18.0003 14.1212 18.1551 13.6825 18.5233L13.4977 18.6842L12.5768 19.5595C11.1687 20.8831 9.96823 21.5258 8.24947 21.5258C6.56318 21.5258 5.10478 21.2718 3.88052 20.757L6.82811 19.9527C7.27538 20.0014 7.74909 20.0258 8.24947 20.0258C9.43222 20.0258 10.2812 19.6109 11.3357 18.6632L11.5939 18.4245L12.1257 17.9134C12.3624 17.6866 12.5397 17.5241 12.7182 17.3742C13.4018 16.8006 14.0232 16.5003 14.7508 16.5003ZM19.0312 2.96997C20.4286 4.36743 20.4286 6.63317 19.0312 8.03063L18.743 8.31934C19.8944 9.72069 19.8528 11.2058 18.7819 12.2799L16.7807 14.2811C16.4875 14.5737 16.0127 14.5733 15.72 14.2802C15.4274 13.987 15.4278 13.5121 15.721 13.2195L17.7197 11.2207C18.2047 10.7343 18.2608 10.1304 17.6799 9.38239L9.06283 17.999C8.78596 18.2758 8.44162 18.4757 8.06386 18.5787L2.94817 19.9739C2.38829 20.1266 1.87456 19.6128 2.02726 19.053L3.42244 13.9373C3.52547 13.5595 3.7253 13.2152 4.00217 12.9383L13.9705 2.96997C15.368 1.57251 17.6337 1.57251 19.0312 2.96997ZM15.0312 4.03063L5.06283 13.999C4.97054 14.0913 4.90393 14.206 4.86959 14.332L3.81974 18.1814L7.66918 17.1315C7.7951 17.0972 7.90988 17.0306 8.00217 16.9383L17.9705 6.96997C18.7822 6.1583 18.7822 4.84231 17.9705 4.03063C17.1588 3.21896 15.8428 3.21896 15.0312 4.03063Z\" fill=\"currentColor\"/>",
  highlighter: "<path d=\"M20.2586 2.00391C20.6383 2.00425 20.9518 2.28669 21.0011 2.65281L21.0079 2.75458L21.0038 7.25229C21.0009 8.40861 20.1271 9.36025 19.0029 9.48624L19.0025 11.746C19.0025 12.9369 18.0773 13.9117 16.9065 13.9908L16.7525 13.996L16.501 13.9959L16.5018 16.7876C16.5018 17.6026 16.0617 18.3489 15.3601 18.7458L15.2058 18.8254L8.57108 21.9317C8.10485 22.1499 7.57412 21.8446 7.5096 21.3531L7.50307 21.2524L7.503 13.9959L7.25 13.996C6.05914 13.996 5.08436 13.0708 5.00519 11.9001L5 11.746L5.00044 9.48671C3.92882 9.36846 3.08392 8.49764 3.00589 7.4144L3 7.25039V2.75391C3 2.33969 3.33579 2.00391 3.75 2.00391C4.1297 2.00391 4.44349 2.28606 4.49315 2.65214L4.5 2.75391V7.25039C4.5 7.63009 4.78215 7.94388 5.14823 7.99355L5.25 8.00039L18.7513 8.00039C19.1316 7.99977 19.4461 7.71712 19.4967 7.35138L19.5038 7.24972L19.5079 2.75323C19.5083 2.33902 19.8444 2.00353 20.2586 2.00391ZM15.001 13.9959H9.003L9.00307 20.0731L14.5698 17.4669C14.8004 17.3589 14.9582 17.1427 14.994 16.8953L15.0018 16.7876L15.001 13.9959ZM17.502 9.49991H6.5V11.746C6.5 12.1257 6.78215 12.4395 7.14823 12.4892L7.25 12.496H16.7525C17.1322 12.496 17.446 12.2139 17.4956 11.8478L17.5025 11.746L17.502 9.49991Z\" fill=\"currentColor\"/>",
  eyeOff: "<path d=\"M2.21967 2.21967C1.9534 2.48594 1.9292 2.9026 2.14705 3.19621L2.21967 3.28033L6.25424 7.3149C4.33225 8.66437 2.89577 10.6799 2.29888 13.0644C2.1983 13.4662 2.4425 13.8735 2.84431 13.9741C3.24613 14.0746 3.6534 13.8305 3.75399 13.4286C4.28346 11.3135 5.59112 9.53947 7.33416 8.39452L9.14379 10.2043C8.43628 10.9258 8 11.9143 8 13.0046C8 15.2138 9.79086 17.0046 12 17.0046C13.0904 17.0046 14.0788 16.5683 14.8004 15.8608L20.7197 21.7803C21.0126 22.0732 21.4874 22.0732 21.7803 21.7803C22.0466 21.5141 22.0708 21.0974 21.8529 20.8038L21.7803 20.7197L15.6668 14.6055L15.668 14.604L14.4679 13.4061L11.598 10.5368L11.6 10.536L8.71877 7.65782L8.72 7.656L7.58672 6.52549L3.28033 2.21967C2.98744 1.92678 2.51256 1.92678 2.21967 2.21967ZM10.2041 11.2655L13.7392 14.8006C13.2892 15.2364 12.6759 15.5046 12 15.5046C10.6193 15.5046 9.5 14.3853 9.5 13.0046C9.5 12.3287 9.76824 11.7154 10.2041 11.2655ZM12 5.5C10.9997 5.5 10.0291 5.64807 9.11109 5.925L10.3481 7.16119C10.8839 7.05532 11.4364 7 12 7C15.9231 7 19.3099 9.68026 20.2471 13.4332C20.3475 13.835 20.7546 14.0794 21.1565 13.9791C21.5584 13.8787 21.8028 13.4716 21.7024 13.0697C20.5994 8.65272 16.6155 5.5 12 5.5ZM12.1947 9.00928L15.996 12.81C15.8942 10.7531 14.2472 9.10764 12.1947 9.00928Z\" fill=\"currentColor\"/>",
  eye: "<path d=\"M11.9999 9.00462C14.209 9.00462 15.9999 10.7955 15.9999 13.0046C15.9999 15.2138 14.209 17.0046 11.9999 17.0046C9.79073 17.0046 7.99987 15.2138 7.99987 13.0046C7.99987 10.7955 9.79073 9.00462 11.9999 9.00462ZM11.9999 10.5046C10.6192 10.5046 9.49987 11.6239 9.49987 13.0046C9.49987 14.3853 10.6192 15.5046 11.9999 15.5046C13.3806 15.5046 14.4999 14.3853 14.4999 13.0046C14.4999 11.6239 13.3806 10.5046 11.9999 10.5046ZM11.9999 5.5C16.6134 5.5 20.596 8.65001 21.701 13.0644C21.8016 13.4662 21.5574 13.8735 21.1556 13.9741C20.7537 14.0746 20.3465 13.8305 20.2459 13.4286C19.307 9.67796 15.9212 7 11.9999 7C8.07681 7 4.68997 9.68026 3.75273 13.4332C3.65237 13.835 3.24523 14.0794 2.84336 13.9791C2.44149 13.8787 2.19707 13.4716 2.29743 13.0697C3.40052 8.65272 7.38436 5.5 11.9999 5.5Z\" fill=\"currentColor\"/>",
  emoji: "<path d=\"M12 1.99805C17.5237 1.99805 22.0015 6.47589 22.0015 11.9996C22.0015 17.5233 17.5237 22.0011 12 22.0011C6.47626 22.0011 1.99841 17.5233 1.99841 11.9996C1.99841 6.47589 6.47626 1.99805 12 1.99805ZM12 3.49805C7.30469 3.49805 3.49841 7.30432 3.49841 11.9996C3.49841 16.6949 7.30469 20.5011 12 20.5011C16.6952 20.5011 20.5015 16.6949 20.5015 11.9996C20.5015 7.30432 16.6952 3.49805 12 3.49805ZM8.4617 14.7829C9.31084 15.8606 10.6019 16.5012 11.9999 16.5012C13.3962 16.5012 14.6856 15.8624 15.5349 14.7871C15.7916 14.462 16.2633 14.4066 16.5883 14.6634C16.9134 14.9201 16.9688 15.3917 16.712 15.7168C15.5813 17.1485 13.8601 18.0012 11.9999 18.0012C10.1373 18.0012 8.41408 17.1462 7.28348 15.7112C7.02713 15.3859 7.08307 14.9143 7.40843 14.658C7.73379 14.4016 8.20535 14.4576 8.4617 14.7829ZM9.00041 8.75024C9.69037 8.75024 10.2497 9.30956 10.2497 9.99953C10.2497 10.6895 9.69037 11.2488 9.00041 11.2488C8.31045 11.2488 7.75112 10.6895 7.75112 9.99953C7.75112 9.30956 8.31045 8.75024 9.00041 8.75024ZM15.0004 8.75024C15.6904 8.75024 16.2497 9.30956 16.2497 9.99953C16.2497 10.6895 15.6904 11.2488 15.0004 11.2488C14.3104 11.2488 13.7511 10.6895 13.7511 9.99953C13.7511 9.30956 14.3104 8.75024 15.0004 8.75024Z\" fill=\"currentColor\"/>",
  eraser: "<path d=\"M15.8697 2.66878L20.8382 7.6373C21.7169 8.51598 21.7169 9.9406 20.8382 10.8193L12.1564 19.4998L18.2543 19.5C18.634 19.5 18.9478 19.7821 18.9975 20.1482L19.0043 20.25C19.0043 20.6297 18.7222 20.9435 18.3561 20.9931L18.2543 21L9.84431 21.0012C9.2281 21.0348 8.6007 20.8163 8.12998 20.3456L3.16145 15.377C2.28277 14.4984 2.28277 13.0737 3.16145 12.1951L12.6877 2.66878C13.5664 1.7901 14.991 1.7901 15.8697 2.66878ZM5.70844 11.7678L4.22211 13.2557C3.92922 13.5486 3.92922 14.0235 4.22211 14.3164L9.19064 19.2849C9.33708 19.4314 9.52903 19.5046 9.72097 19.5046L9.74985 19.5L9.78834 19.5016C9.95725 19.4864 10.122 19.4142 10.2513 19.2849L11.7374 17.7978L5.70844 11.7678ZM13.7484 3.72944L6.76944 10.7068L12.7984 16.7368L19.7776 9.75862C20.0705 9.46573 20.0705 8.99085 19.7776 8.69796L14.8091 3.72944C14.5162 3.43654 14.0413 3.43654 13.7484 3.72944Z\" fill=\"currentColor\"/>",
  pointer: "<path d=\"M5.5 3.48325C5.5 2.23498 6.93571 1.53286 7.92098 2.29927L21.4353 12.8116C22.5626 13.6885 21.9425 15.4956 20.5143 15.4956H13.6619C13.1574 15.4956 12.6806 15.7264 12.3676 16.1222L8.17661 21.4224C7.2945 22.538 5.5 21.9142 5.5 20.492L5.5 3.48325ZM20.5143 13.9956L7 3.48325L7 20.492L11.191 15.1918C11.7884 14.4363 12.6987 13.9956 13.6619 13.9956H20.5143Z\" fill=\"currentColor\"/>",
  text: "<path d=\"M5 4.75C5 4.33579 5.33579 4 5.75 4H18.25C18.6642 4 19 4.33579 19 4.75V6.75C19 7.16421 18.6642 7.5 18.25 7.5C17.8358 7.5 17.5 7.16421 17.5 6.75V5.5H12.75L12.75 18.5H14.25C14.6642 18.5 15 18.8358 15 19.25C15 19.6642 14.6642 20 14.25 20H9.75C9.33579 20 9 19.6642 9 19.25C9 18.8358 9.33579 18.5 9.75 18.5H11.25L11.25 5.5H6.5V6.75C6.5 7.16421 6.16421 7.5 5.75 7.5C5.33579 7.5 5 7.16421 5 6.75V4.75Z\" fill=\"currentColor\"/>",
  shapes: "<path d=\"M8.75 3.5C5.85051 3.5 3.5 5.85051 3.5 8.75C3.5 11.3949 5.45578 13.5829 8 13.9468V15.4588C4.62504 15.0857 2 12.2244 2 8.75C2 5.02208 5.02208 2 8.75 2C12.2244 2 15.0857 4.62504 15.4588 8H13.9468C13.5829 5.45578 11.3949 3.5 8.75 3.5ZM12.25 9C10.4551 9 9 10.4551 9 12.25V18.75C9 20.5449 10.4551 22 12.25 22H18.75C20.5449 22 22 20.5449 22 18.75V12.25C22 10.4551 20.5449 9 18.75 9H12.25ZM10.5 12.25C10.5 11.2835 11.2835 10.5 12.25 10.5H18.75C19.7165 10.5 20.5 11.2835 20.5 12.25V18.75C20.5 19.7165 19.7165 20.5 18.75 20.5H12.25C11.2835 20.5 10.5 19.7165 10.5 18.75V12.25Z\" fill=\"currentColor\"/>",
  spotlight: "<path d=\"M17.4998 2C17.4998 1.58579 17.164 1.25 16.7498 1.25C16.3356 1.25 15.9998 1.58579 15.9998 2V3C15.9998 3.41421 16.3356 3.75 16.7498 3.75C17.164 3.75 17.4998 3.41421 17.4998 3V2ZM21.5301 2.46967C21.2372 2.17678 20.7623 2.17678 20.4694 2.46967L18.4694 4.46967C18.1765 4.76256 18.1765 5.23744 18.4694 5.53033C18.7623 5.82322 19.2372 5.82322 19.5301 5.53033L21.5301 3.53033C21.823 3.23744 21.823 2.76256 21.5301 2.46967ZM8.0301 17.0303L9.5301 15.5303C9.823 15.2374 9.823 14.7626 9.5301 14.4697C9.23721 14.1768 8.76234 14.1768 8.46944 14.4697L6.96944 15.9697C6.67655 16.2626 6.67655 16.7374 6.96944 17.0303C7.26234 17.3232 7.73721 17.3232 8.0301 17.0303ZM8.24977 6V10.6893L3.0301 15.909C2.15142 16.7877 2.15142 18.2123 3.0301 19.091L4.90878 20.9697C5.78746 21.8484 7.21208 21.8483 8.09076 20.9697L13.3104 15.75H17.9998C18.1987 15.75 18.3895 15.671 18.5301 15.5303L20.4694 13.591C21.3481 12.7123 21.3481 11.2877 20.4694 10.409L13.5908 3.53033C12.7121 2.65165 11.2875 2.65165 10.4088 3.53033L8.46944 5.46967C8.32879 5.61032 8.24977 5.80109 8.24977 6ZM11.4694 4.59099C11.7623 4.2981 12.2372 4.2981 12.5301 4.59099L19.4088 11.4697C19.7017 11.7626 19.7017 12.2374 19.4088 12.5303L17.9998 13.9393L10.0604 6L11.4694 4.59099ZM9.74977 7.81066L16.1891 14.25H13.3104L9.74977 10.6893V7.81066ZM8.99977 12.0607L11.9391 15L7.0301 19.909C6.73721 20.2019 6.26234 20.2019 5.96944 19.909L4.09076 18.0303C3.79787 17.7374 3.79787 17.2626 4.09076 16.9697L8.99977 12.0607ZM20.9998 8H21.9998C22.414 8 22.7498 7.66421 22.7498 7.25C22.7498 6.83579 22.414 6.5 21.9998 6.5H20.9998C20.5856 6.5 20.2498 6.83579 20.2498 7.25C20.2498 7.66421 20.5856 8 20.9998 8Z\" fill=\"currentColor\"/>",
  undo: "<path d=\"M4.75 2C5.1297 2 5.44349 2.28215 5.49315 2.64823L5.5 2.75V8.44L10.0743 3.88014C12.5163 1.43819 16.4385 1.37863 18.9526 3.70146L19.1385 3.88014C21.6415 6.38313 21.6415 10.4413 19.1385 12.9443L10.2933 21.7835C10.0003 22.0762 9.52558 22.0759 9.23269 21.783C8.93979 21.4901 8.94013 21.0151 9.23315 20.7223L18.0778 11.8836C19.995 9.96641 19.995 6.85801 18.0778 4.9408C16.2187 3.08169 13.2395 3.02535 11.3118 4.77248L11.1342 4.94156L6.562 9.5L12.25 9.50018C12.6297 9.50018 12.9435 9.78234 12.9932 10.1484L13 10.2502C13 10.6299 12.7178 10.9437 12.3518 10.9933L12.25 11.0002H4.75C4.3703 11.0002 4.05651 10.718 4.00685 10.352L4 10.2502V2.75C4 2.33579 4.33579 2 4.75 2Z\" fill=\"currentColor\"/>",
  redo: "<path d=\"M19.2501 2C18.8704 2 18.5566 2.28215 18.507 2.64823L18.5001 2.75V8.44L13.9258 3.88014C11.4838 1.43819 7.56165 1.37863 5.0475 3.70146L4.86162 3.88014C2.35863 6.38313 2.35863 10.4413 4.86162 12.9443L13.7068 21.7835C13.9998 22.0762 14.4745 22.0759 14.7674 21.783C15.0603 21.4901 15.06 21.0151 14.767 20.7223L5.92228 11.8836C4.00507 9.96641 4.00507 6.85801 5.92228 4.9408C7.78139 3.08169 10.7606 3.02535 12.6883 4.77248L12.8659 4.94156L17.4381 9.5L11.7501 9.50018C11.3704 9.50018 11.0566 9.78234 11.007 10.1484L11.0001 10.2502C11.0001 10.6299 11.2823 10.9437 11.6483 10.9933L11.7501 11.0002H19.2501C19.6298 11.0002 19.9436 10.718 19.9933 10.352L20.0001 10.2502V2.75C20.0001 2.33579 19.6643 2 19.2501 2Z\" fill=\"currentColor\"/>",
  clear: "<path d=\"M10 5H14C14 3.89543 13.1046 3 12 3C10.8954 3 10 3.89543 10 5ZM8.5 5C8.5 3.067 10.067 1.5 12 1.5C13.933 1.5 15.5 3.067 15.5 5H21.25C21.6642 5 22 5.33579 22 5.75C22 6.16421 21.6642 6.5 21.25 6.5H19.9309L18.7589 18.6112C18.5729 20.5334 16.9575 22 15.0263 22H8.97369C7.04254 22 5.42715 20.5334 5.24113 18.6112L4.06908 6.5H2.75C2.33579 6.5 2 6.16421 2 5.75C2 5.33579 2.33579 5 2.75 5H8.5ZM10.5 9.75C10.5 9.33579 10.1642 9 9.75 9C9.33579 9 9 9.33579 9 9.75V17.25C9 17.6642 9.33579 18 9.75 18C10.1642 18 10.5 17.6642 10.5 17.25V9.75ZM14.25 9C14.6642 9 15 9.33579 15 9.75V17.25C15 17.6642 14.6642 18 14.25 18C13.8358 18 13.5 17.6642 13.5 17.25V9.75C13.5 9.33579 13.8358 9 14.25 9ZM6.73416 18.4667C6.84577 19.62 7.815 20.5 8.97369 20.5H15.0263C16.185 20.5 17.1542 19.62 17.2658 18.4667L18.4239 6.5H5.57608L6.73416 18.4667Z\" fill=\"currentColor\"/>",
  more: '<path d="M7.75 12C7.75 12.9665 6.9665 13.75 6 13.75C5.0335 13.75 4.25 12.9665 4.25 12C4.25 11.0335 5.0335 10.25 6 10.25C6.9665 10.25 7.75 11.0335 7.75 12ZM13.75 12C13.75 12.9665 12.9665 13.75 12 13.75C11.0335 13.75 10.25 12.9665 10.25 12C10.25 11.0335 11.0335 10.25 12 10.25C12.9665 10.25 13.75 11.0335 13.75 12ZM18 13.75C18.9665 13.75 19.75 12.9665 19.75 12C19.75 11.0335 18.9665 10.25 18 10.25C17.0335 10.25 16.25 11.0335 16.25 12C16.25 12.9665 17.0335 13.75 18 13.75Z" fill="currentColor"/>',
  close: "<path d=\"M4.39705 4.55379L4.46967 4.46967C4.73594 4.2034 5.1526 4.1792 5.44621 4.39705L5.53033 4.46967L12 10.939L18.4697 4.46967C18.7626 4.17678 19.2374 4.17678 19.5303 4.46967C19.8232 4.76256 19.8232 5.23744 19.5303 5.53033L13.061 12L19.5303 18.4697C19.7966 18.7359 19.8208 19.1526 19.6029 19.4462L19.5303 19.5303C19.2641 19.7966 18.8474 19.8208 18.5538 19.6029L18.4697 19.5303L12 13.061L5.53033 19.5303C5.23744 19.8232 4.76256 19.8232 4.46967 19.5303C4.17678 19.2374 4.17678 18.7626 4.46967 18.4697L10.939 12L4.46967 5.53033C4.2034 5.26406 4.1792 4.8474 4.39705 4.55379L4.46967 4.46967L4.39705 4.55379Z\" fill=\"currentColor\"/>",
};
function libraryFluentIcon(name, size) {
  const px = size || 20;
  return '<svg width="' + px + '" height="' + px + '" style="width:calc(' + px + 'px/var(--bz,1));height:calc(' + px + 'px/var(--bz,1));flex:none" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + (LIBRARY_FLUENT_ICONS[name] || '') + '</svg>';
}

let libraryPenOn = false, libraryPenColor = '#D32F2F', libraryPenErase = false, libraryPenDrawing = false, libraryPenWidth = 2.5;
let libraryEditorTool = 'pen', libraryEditorShape = 'circle', libraryEditorPanel = null, libraryEditorOpacity = 1;
let libraryEmojiSel = '\u2B50', libraryEmojiBase = '\u2B50', libraryEmojiSkinOk = false, libraryEmojiSize = 44;
let libraryEmojiView = 'small', libraryEmojiCat = 2, libraryEmojiQuery = '', libraryEmojiSkin = '';
let libraryEmojiData = null, libraryEmojiLoading = false, libraryEmojiPlaced = null, libraryEmojiEffectTimer = null;
const LIBRARY_HIGHLIGHT_COLORS = ['#FFE000', '#50DC78', '#FFB3D9', '#8ECBFF', '#FFC078', '#D0BFFF'];
let libraryHighlightColor = '#FFE000';
let libraryHighlightOpacity = 0.42, libraryHighlightWeight = 30;
const LIBRARY_EDITOR_COLORS = ['#111111', '#D32F2F', '#E67E22', '#F1C40F', '#2E7D32', '#16A085', '#1565C0', '#6C3483', '#C2185B', '#795548', '#7F8C8D', '#FFFFFF', '#00BCD4', '#8BC34A', '#FF5722', '#3F51B5', '#FFC107'];
let libraryUndoStack = [], libraryRedoStack = [];
// Laser writing : a temporary
// glowing stroke for pointing at the page during class. It lives on
// its own canvas above the saved marks, is never saved, never enters
// undo history, and fades away by itself a few seconds after the
// stroke ends. Colours are the Zoom whiteboard set, exact shades and
// order from the reference screenshot with the correction: red, blue, black / green, purple, grey.
const LIBRARY_LASER_COLORS = [['Red', '#D70F1E'], ['Blue', '#005AC8'], ['Black', '#000000'], ['Green', '#339951'], ['Purple', '#5300F9'], ['Grey', '#6E7680']];
let libraryLaserColor = '#D70F1E';
let libraryLaserStrokes = [], libraryLaserDrawing = null, libraryLaserRaf = null;
// Magnifier : a round lens that sits clear of
// the finger/arrow point, zooming the actual Library page and
// editor marks underneath. A small circle marks the exact place
// being touched, outside the lens; inside the lens there is no dot
// and no mouse arrow, only the zoomed place at its centre. It saves
// nothing and never enters undo history. Zoom levels are
// 1.5x / 2x / 3x / 4x, default 2x.
let libraryMagnifierZoom = 2, libraryMagnifierPoint = null, libraryMagnifierTouch = false;
let libraryMagnifierCloneKey = null, libraryMagnifierRefreshTimer = null, libraryMagnifierBuilding = false;
let libraryMagnifierListenersOn = false;
let libraryMagnifierPointerId = null, libraryMagnifierRaf = null;
let libraryMagnifierMetrics = null, libraryMagnifierChromeCache = null;

let libraryEditorCurrentKey = null;
let libraryEditorLoadPending = null;
// Which page the in-memory undo/redo stacks belong to, and whether
// they still need writing to storage. Undo history is kept per page
// so closing the editor (X) and reopening it does not lose undo
// .
let libraryEditorStacksKey = null, libraryEditorHistoryDirty = false;
function libraryEditorKey() {
  var k = '';
  try { k = __annConfig.getPageKey ? __annConfig.getPageKey() : ''; } catch (e) { k = ''; }
  if (!k) k = location.pathname + location.search + location.hash;
  return (__annConfig.storagePrefix || 'ann-editor-') + k;
}
function libraryEditorHistoryKey(key) { return key + '-history'; }
function libraryEditorSaveHistory() {
  const key = libraryEditorCurrentKey || libraryEditorKey();
  if (libraryEditorStacksKey && libraryEditorStacksKey !== key) return;
  // Trimmed to a size budget so history can never crowd the marks
  // themselves out of storage; newest steps are kept.
  let undo = libraryUndoStack.slice(-15), redo = libraryRedoStack.slice(-15);
  const size = () => undo.reduce((n, s) => n + s.length, 0) + redo.reduce((n, s) => n + s.length, 0);
  while (size() > 1200000 && undo.length > 1) undo.shift();
  while (size() > 1200000 && redo.length) redo.shift();
  try {
    if (!undo.length && !redo.length) localStorage.removeItem(libraryEditorHistoryKey(key));
    else localStorage.setItem(libraryEditorHistoryKey(key), JSON.stringify({ undo: undo, redo: redo }));
    libraryEditorHistoryDirty = false;
  } catch (e) {
    // Storage full: drop other pages' histories (never their marks) and
    // retry with only the newest steps. If even that fails, the stacks
    // stay in memory, so reopening the editor on this page still undoes.
    try {
      const mine = libraryEditorHistoryKey(key), drop = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k !== mine && k.indexOf('ann-editor-') === 0 && /-history$/.test(k)) drop.push(k);
      }
      drop.forEach(k => localStorage.removeItem(k));
      while (undo.length > 3) undo.shift();
      localStorage.setItem(mine, JSON.stringify({ undo: undo, redo: [] }));
      libraryEditorHistoryDirty = false;
    } catch (e2) { libraryEditorHistoryDirty = true; }
  }
}
function libraryEditorLoadHistory(key) {
  libraryUndoStack = []; libraryRedoStack = [];
  libraryEditorStacksKey = key;
  libraryEditorHistoryDirty = false;
  try {
    const h = JSON.parse(localStorage.getItem(libraryEditorHistoryKey(key)) || 'null');
    if (h) {
      const clean = a => Array.isArray(a) ? a.filter(s => typeof s === 'string' && s.indexOf('data:image/') === 0).slice(-30) : [];
      libraryUndoStack = clean(h.undo); libraryRedoStack = clean(h.redo);
    }
  } catch (e) { /* no usable history: start fresh */ }
}
function libraryEditorSave() {
  const c = document.getElementById('ann-pen-canvas'); if (!c) return;
  const key = libraryEditorCurrentKey || libraryEditorKey();
  try { localStorage.setItem(key, c.toDataURL('image/png')); } catch (e) { /* storage full: keep marks on screen */ }
  if (libraryEditorHistoryDirty) libraryEditorSaveHistory();
}
function libraryLaserCanvas() { return document.getElementById('ann-laser-canvas') || libraryEditorLaserEl; }
function libraryLaserClear() {
  libraryLaserStrokes = []; libraryLaserDrawing = null;
  if (libraryLaserRaf) { cancelAnimationFrame(libraryLaserRaf); libraryLaserRaf = null; }
  const lc = libraryLaserCanvas();
  if (lc) lc.getContext('2d').clearRect(0, 0, lc.width, lc.height);
}
function libraryLaserLoop() {
  libraryLaserRaf = null;
  const lc = libraryLaserCanvas(); if (!lc) { libraryLaserStrokes = []; return; }
  const ctx = lc.getContext('2d'), now = Date.now();
  libraryLaserStrokes = libraryLaserStrokes.filter(st => st === libraryLaserDrawing || now - st.born < 3000);
  ctx.clearRect(0, 0, lc.width, lc.height);
  libraryLaserStrokes.forEach(st => {
    const age = st === libraryLaserDrawing ? 0 : now - st.born;
    const alpha = age < 1600 ? 1 : Math.max(0, 1 - (age - 1600) / 1400);
    if (alpha <= 0 || !st.pts.length) return;
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = st.color; ctx.fillStyle = st.color;
    ctx.lineWidth = 5.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.shadowColor = st.color; ctx.shadowBlur = 10;
    ctx.beginPath();
    let pen = false;
    st.pts.forEach(pt => {
      if (!pt) { pen = false; return; }
      if (!pen) { ctx.moveTo(pt[0], pt[1]); pen = true; } else ctx.lineTo(pt[0], pt[1]);
    });
    ctx.stroke();
    // Bright head dot at the writing end, as in the approved preview.
    const head = st.pts[st.pts.length - 1];
    if (head) { ctx.beginPath(); ctx.arc(head[0], head[1], 4.5, 0, Math.PI * 2); ctx.fill(); }
    ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  });
  if (libraryLaserStrokes.length) libraryLaserRaf = requestAnimationFrame(libraryLaserLoop);
}
function libraryLaserKick() { if (!libraryLaserRaf) libraryLaserRaf = requestAnimationFrame(libraryLaserLoop); }
function libraryMagnifierActive() { return libraryPenOn && libraryEditorTool === 'magnifier'; }
function libraryMagnifierEls() {
  return {
    lens: document.getElementById('ann-editor-magnifier'),
    inner: document.getElementById('ann-editor-magnifier-inner'),
    badge: document.getElementById('ann-editor-magnifier-badge'),
    dot: document.getElementById('ann-editor-magnifier-dot'),
    fly: document.getElementById('ann-editor-magnifier-flyout')
  };
}
function libraryMagnifierEnsure() {
  let els = libraryMagnifierEls();
  if (!els.lens) {
    const lens = document.createElement('div');
    lens.id = 'ann-editor-magnifier';
    lens.setAttribute('aria-hidden', 'true');
    lens.style.cssText = 'position:fixed;left:0;top:0;will-change:transform;z-index:202;border-radius:50%;border:calc(3px/var(--bz,1)) solid #0E4D45;background:#F9F8F5;overflow:hidden;pointer-events:none;box-shadow:0 calc(14px/var(--bz,1)) calc(38px/var(--bz,1)) rgba(14,77,69,.28),inset 0 0 0 calc(2px/var(--bz,1)) #fff;display:none;box-sizing:border-box';
    lens.innerHTML = '<div id="ann-editor-magnifier-inner" style="position:absolute;left:0;top:0;transform-origin:0 0;background:#F9F8F5;pointer-events:none"></div>'
      + '<div style="position:absolute;inset:0;border-radius:50%;pointer-events:none;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.34),rgba(255,255,255,0) 46%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.65),inset 0 calc(-14px/var(--bz,1)) calc(28px/var(--bz,1)) rgba(14,77,69,.10)"></div>'
      + '<div id="ann-editor-magnifier-badge" style="position:absolute;left:50%;bottom:calc(12px/var(--bz,1));transform:translateX(-50%);background:#0E4D45;color:#fff;font-size:calc(12px/var(--bz,1));font-weight:700;border-radius:999px;padding:calc(3px/var(--bz,1)) calc(10px/var(--bz,1));letter-spacing:.3px;line-height:1.35">2\u00D7</div>';
    document.body.appendChild(lens);
    // Small outer circle on the exact finger/arrow place, outside
    // the lens (preview v3). No fake arrow is drawn: the editor
    // canvas cursor is 'none' while the Magnifier is active, so the
    // real PC arrow does not show inside the lens either.
    const dot = document.createElement('div');
    dot.id = 'ann-editor-magnifier-dot';
    dot.setAttribute('aria-hidden', 'true');
    dot.style.cssText = 'position:fixed;left:0;top:0;will-change:transform;z-index:202;width:calc(46px/var(--bz,1));height:calc(46px/var(--bz,1));border-radius:50%;border:calc(3px/var(--bz,1)) solid #0E4D45;background:radial-gradient(circle,#0E4D45 0 calc(4px/var(--bz,1)),transparent calc(4.5px/var(--bz,1)));box-shadow:0 calc(2px/var(--bz,1)) calc(10px/var(--bz,1)) rgba(14,77,69,.18);pointer-events:none;display:none;box-sizing:border-box';
    document.body.appendChild(dot);
    els = libraryMagnifierEls();
  }
  if (!els.fly) {
    const fly = document.createElement('div');
    fly.id = 'ann-editor-magnifier-flyout';
    fly.style.cssText = 'position:fixed;left:calc(56px/var(--bz,1));top:52%;z-index:203;background:#fff;border:1px solid #E3E1DA;border-radius:calc(16px/var(--bz,1));padding:calc(10px/var(--bz,1));box-shadow:0 8px 28px rgba(0,0,0,.16);display:none;box-sizing:border-box';
    document.body.appendChild(fly);
    els = libraryMagnifierEls();
  }
  const size = innerWidth <= 480 ? 176 : 230;
  const bzNow = libraryPenFabZoom();
  const sizeKey = size + '|' + bzNow;
  if (els.lens.dataset.magSizeKey !== sizeKey) {
    els.lens.dataset.magSizeKey = sizeKey;
    els.lens.style.width = 'calc(' + size + 'px/var(--bz,1))';
    els.lens.style.height = 'calc(' + size + 'px/var(--bz,1))';
    libraryMagnifierMetrics = null;
  }
  [els.lens, els.dot, els.fly].forEach(el => {
    if (el && el.dataset.magBz !== String(bzNow)) { el.dataset.magBz = String(bzNow); libraryBarsZoomVar(el); }
  });
  if (!libraryMagnifierListenersOn) {
    libraryMagnifierListenersOn = true;
    document.addEventListener('pointerdown', e => {
      if (!libraryMagnifierActive()) return;
      if (libraryMagnifierOverChrome(e.clientX, e.clientY)) return;
      libraryMagnifierPointerId = e.pointerId;
      libraryMagnifierSetPoint(e.clientX, e.clientY, e.pointerType !== 'mouse');
    });
    document.addEventListener('pointermove', e => {
      if (!libraryMagnifierActive()) return;
      if (e.pointerType !== 'mouse' && libraryMagnifierPointerId !== null && e.pointerId !== libraryMagnifierPointerId) return;
      const pts = e.getCoalescedEvents ? e.getCoalescedEvents() : null;
      const pt = pts && pts.length ? pts[pts.length - 1] : e;
      if (libraryMagnifierOverChrome(pt.clientX, pt.clientY)) return;
      libraryMagnifierSetPoint(pt.clientX, pt.clientY, e.pointerType !== 'mouse');
    });
    ['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, e => {
      if (e.pointerId === libraryMagnifierPointerId) libraryMagnifierPointerId = null;
    }));
    document.addEventListener('scroll', e => {
      if (!libraryMagnifierActive() || libraryMagnifierBuilding) return;
      if (e.target && e.target.closest && e.target.closest('#ann-editor-magnifier')) return;
      libraryMagnifierScheduleRefresh();
    }, true);
    window.addEventListener('resize', () => { if (libraryMagnifierActive()) libraryMagnifierScheduleRefresh(); });
    if (window.visualViewport) window.visualViewport.addEventListener('resize', () => { if (libraryMagnifierActive()) libraryMagnifierScheduleRefresh(); });
  }
  return els;
}
function libraryMagnifierOverChrome(x, y) {
  // Cached editor-chrome rects: reading eleven getBoundingClientRect
  // values on every touch move forced a reflow of the whole cloned
  // page each time, which is what made the lens lag behind the
  // finger on mobile. The cache refreshes twice a second and on
  // every sync/refresh, so chrome that moves is picked up at once
  // for any practical purpose.
  const now = Date.now();
  if (!libraryMagnifierChromeCache || now - libraryMagnifierChromeCache.at > 500) {
    const rects = [];
    const ids = ['ann-side-bar', 'ann-side-panel', 'ann-pen-fab', 'ann-lesson-btn', 'ann-pen-bar', 'ann-editor-pen-flyout', 'ann-editor-shape-flyout', 'ann-editor-emoji-flyout', 'ann-editor-laser-flyout', 'ann-editor-magnifier-flyout', 'ann-editor-textbox'];
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width && r.height && getComputedStyle(el).display !== 'none') rects.push(r);
    });
    const pill = document.querySelector('.library-player');
    if (pill) { const r = pill.getBoundingClientRect(); if (r.width && r.height) rects.push(r); }
    libraryMagnifierChromeCache = { at: now, rects: rects };
  }
  return libraryMagnifierChromeCache.rects.some(r => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom);
}
function libraryMagnifierHide() {
  const els = libraryMagnifierEls();
  if (els.lens) els.lens.style.display = 'none';
  if (els.dot) els.dot.style.display = 'none';
}
function libraryMagnifierCloneLayer(src) {
  if (!src) return null;
  const rect = src.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  const clone = src.cloneNode(true);
  const orig = [src].concat(Array.from(src.querySelectorAll('*')));
  const copy = [clone].concat(Array.from(clone.querySelectorAll('*')));
  const pairs = [];
  const removeSel = 'script,style,iframe,video,#ann-pen-bar,#ann-editor-pen-flyout,#ann-editor-shape-flyout,#ann-editor-emoji-flyout,#ann-editor-laser-flyout,#ann-editor-magnifier-flyout,#ann-editor-magnifier,#ann-editor-magnifier-arrow,#ann-editor-magnifier-dot,#ann-pen-fab,#ann-lesson-btn,#ann-editor-spotlight,#ann-editor-textbox,.library-player,[data-editor-drag]';
  orig.forEach((o, i) => {
    const c = copy[i]; if (!c) return;
    pairs.push([o, c]);
    if (o !== src && o.matches && o.matches(removeSel)) c.dataset.magRemove = '1';
    Array.from(c.attributes || []).forEach(a => {
      // The clone must not carry duplicate ids, but layout rules are
      // written against ids (the reader page pan transform,
      // the Library content padding, the blurred page). Dropping the
      // id silently dropped those rules in the clone, so the lens
      // zoomed a different word than the one under the arrow
      // . Keep the id as data-mag-id instead;
      // libraryMagnifierIdCss re-issues the id rules against it.
      if (a.name === 'id') { c.setAttribute('data-mag-id', a.value); c.removeAttribute('id'); }
      else if (a.name.indexOf('on') === 0) c.removeAttribute(a.name);
    });
    c.removeAttribute('tabindex');
    if (c.tagName === 'A') c.removeAttribute('href');
    if (o.tagName === 'CANVAS') {
      try { c.width = o.width; c.height = o.height; c.getContext('2d').drawImage(o, 0, 0); } catch (e) {}
    }
    if (o.tagName === 'IMG') {
      c.removeAttribute('srcset'); c.removeAttribute('data-src'); c.removeAttribute('data-fallback');
      c.removeAttribute('data-hi'); c.removeAttribute('data-hi-fallback'); c.loading = 'eager';
      if (o.currentSrc) c.src = o.currentSrc; else c.removeAttribute('src');
    }
    if ('value' in o && 'value' in c) { try { c.value = o.value; } catch (e) {} }
    if ('checked' in o && 'checked' in c) c.checked = o.checked;
  });
  clone.querySelectorAll('[data-mag-remove]').forEach(el => el.remove());
  clone.setAttribute('aria-hidden', 'true');
  clone.style.position = 'absolute';
  clone.style.left = rect.left + 'px';
  clone.style.top = rect.top + 'px';
  clone.style.right = 'auto';
  clone.style.bottom = 'auto';
  clone.style.width = rect.width + 'px';
  clone.style.height = rect.height + 'px';
  clone.style.margin = '0';
  clone.style.transform = 'none';
  clone.style.pointerEvents = 'none';
  clone.style.boxSizing = 'border-box';
  return { clone: clone, pairs: pairs };
}
function libraryMagnifierIdCss() {
  // Re-issue every stylesheet rule written against an id, rewritten
  // to the clone's data-mag-id, so the clone lays out exactly like
  // the page on screen. The attribute selector is repeated so it
  // keeps winning over the class rules the id rule used to beat.
  const rewrite = sel => sel.replace(/#(-?[_A-Za-z][_A-Za-z0-9-]*)/g, (m, id) => {
    const a = '[data-mag-id="' + id.replace(/"/g, '\\"') + '"]';
    return a + a + a + a;
  });
  const walk = rules => {
    let css = '';
    Array.from(rules || []).forEach(rule => {
      if (rule.selectorText && rule.selectorText.indexOf('#') >= 0 && rule.style) {
        css += rewrite(rule.selectorText) + '{' + rule.style.cssText + '}';
      } else if (rule.cssRules) {
        const inner = walk(rule.cssRules);
        if (!inner) return;
        if (rule.conditionText !== undefined) css += '@' + (rule.type === 12 ? 'supports' : 'media') + ' ' + rule.conditionText + '{' + inner + '}';
        else if (rule.name) css += '@layer ' + rule.name + '{' + inner + '}';
        else css += inner;
      }
    });
    return css;
  };
  let css = '';
  Array.from(document.styleSheets || []).forEach(sheet => {
    try { css += walk(sheet.cssRules); } catch (e) { /* cross-origin sheet: no layout rules to copy */ }
  });
  return css;
}
function libraryMagnifierKey() {
  const st = typeof HostState !== 'undefined' ? HostState : {};
  // The reader's own scroll position is part of the key: scrolling
  // within one reader/reader page (page number unchanged) must still
  // rebuild the lens clone at the new place, not keep the old one.
  // The page pan, reader zoom and panel zoom move or resize the
  // page without changing the page number, so they are in the key
  // too: after any of them the lens must zoom the word that is
  // actually under the arrow, not where it used to be.
  const area = document.getElementById('ann-page-area');
  return [st.view, st.readerPage, st.readerPage, st.reader2Page, st.bookPage, st.page, st.part, st.lang, st.font,
    st.readerZoom, st.readerZoom, st.reader2Zoom, st.bookZoom, JSON.stringify(st.panelZoom || {}), JSON.stringify(st.panelBlurred || {}),
    typeof libraryreaderPanRatio === 'function' ? libraryreaderPanRatio() : 0,
    innerWidth, innerHeight,
    Math.round(window.scrollX || 0), Math.round(window.scrollY || 0),
    area ? Math.round(area.scrollTop) : 0, area ? Math.round(area.scrollLeft) : 0,
    libraryUndoStack.length, libraryRedoStack.length, libraryLaserStrokes.length].join('|');
}
function libraryMagnifierBuild() {
  const els = libraryMagnifierEnsure();
  if (!els.inner || libraryMagnifierBuilding) return;
  libraryMagnifierBuilding = true;
  try {
    const main = document.querySelector('body > main');
    const sources = [document.querySelector('body > header'), main, document.getElementById('ann-side-panel')];
    const pen = document.getElementById('ann-pen-canvas');
    if (pen && !(main && main.contains(pen))) sources.push(pen);
    const laser = libraryLaserCanvas();
    if (laser && !(main && main.contains(laser))) sources.push(laser);
    const placed = document.getElementById('ann-editor-emoji-placed');
    if (placed && !(main && main.contains(placed))) sources.push(placed);
    const layers = sources.map(libraryMagnifierCloneLayer).filter(Boolean);
    els.inner.innerHTML = '';
    els.inner.style.width = innerWidth + 'px';
    els.inner.style.height = innerHeight + 'px';
    const idCss = libraryMagnifierIdCss();
    if (idCss) {
      const idStyle = document.createElement('style');
      idStyle.textContent = idCss;
      els.inner.appendChild(idStyle);
    }
    layers.forEach(l => els.inner.appendChild(l.clone));
    // Scroll positions only stick once the clone is in the document
    // AND laid out: the lens is display:none until it is placed, and
    // setting scrollTop inside a display:none subtree is silently
    // dropped - that left the clone at scroll 0, so on reader page
    // 5-6 the lens zoomed page 1 . Show the lens
    // (Place runs in the same task, before any paint), force layout,
    // then restore: the reader page area and any inner
    // scroller must show the same place the reader is looking at.
    els.lens.style.display = 'block';
    void els.inner.offsetHeight;
    const restoreScroll = () => layers.forEach(l => l.pairs.forEach(pair => {
      const o = pair[0], c = pair[1];
      if (!c.isConnected || !o.isConnected) return;
      if (o.scrollTop && c.scrollTop !== o.scrollTop) c.scrollTop = o.scrollTop;
      if (o.scrollLeft && c.scrollLeft !== o.scrollLeft) c.scrollLeft = o.scrollLeft;
    }));
    restoreScroll();
    // Clone page images can still be loading and grow the clone's
    // scroll height after this task; re-apply once on the next frame
    // so a clamped scroll position settles on the reader's page.
    requestAnimationFrame(() => { if (libraryMagnifierActive()) restoreScroll(); });
    libraryMagnifierCloneKey = libraryMagnifierKey();
  } finally {
    libraryMagnifierBuilding = false;
  }
}
function libraryMagnifierScheduleRefresh() {
  libraryMagnifierChromeCache = null;
  if (libraryMagnifierRefreshTimer) clearTimeout(libraryMagnifierRefreshTimer);
  libraryMagnifierRefreshTimer = setTimeout(() => {
    libraryMagnifierRefreshTimer = null;
    if (!libraryMagnifierActive()) return;
    if (libraryMagnifierCloneKey !== libraryMagnifierKey()) libraryMagnifierBuild();
    libraryMagnifierPlace();
  }, 140);
}
function libraryMagnifierPlace() {
  if (!libraryMagnifierActive()) { libraryMagnifierHide(); return; }
  // If the page moved since the clone was built (pan, reader zoom,
  // panel zoom, scroll), rebuild first so the word under the arrow
  // is the word at the centre of the lens.
  if (!libraryMagnifierBuilding && libraryMagnifierCloneKey !== libraryMagnifierKey()) libraryMagnifierBuild();
  const els = libraryMagnifierEnsure();
  if (!libraryMagnifierPoint) {
    libraryMagnifierPoint = { x: innerWidth * 0.55, y: innerHeight * 0.45 };
    libraryMagnifierTouch = !!(window.matchMedia && window.matchMedia('(pointer:coarse)').matches);
  }
  const pt = libraryMagnifierPoint;
  els.lens.style.display = 'block';
  // Lens metrics are measured once per size/zoom, not on every move:
  // offsetWidth after a style write reflows the cloned page and the
  // lens falls behind the finger on the phone.
  if (!libraryMagnifierMetrics) {
    libraryMagnifierMetrics = {
      lensR: els.lens.offsetWidth / 2,
      // The clone sits inside the lens border, so its origin is one
      // border width in from the lens edge: without subtracting it
      // the zoomed word sat a border width off the lens centre.
      lensBorder: (els.lens.offsetWidth - els.lens.clientWidth) / 2
    };
  }
  const lensR = libraryMagnifierMetrics.lensR;
  const lensBorder = libraryMagnifierMetrics.lensBorder;
  const bz = libraryPenFabZoom();
  // Preview v3 : the small outer circle sits on
  // the exact finger/arrow place and the lens stays clear of it,
  // above the point (below it near the top edge), so the circle
  // never falls inside the lens. The touched place is still zoomed
  // at the exact centre of the lens, with no dot or arrow drawn
  // over it inside. No horizontal clamp, as in the preview.
  const cx = pt.x;
  const gap = 31 / bz; // outer circle radius 23 + clear space 8
  let cy = pt.y - lensR - gap;
  if (cy - lensR < 8) cy = pt.y + lensR + gap;
  els.lens.style.transform = 'translate3d(' + (cx - lensR) + 'px,' + (cy - lensR) + 'px,0)';
  els.inner.style.transform = 'translate(' + (lensR - lensBorder - pt.x * libraryMagnifierZoom) + 'px,' + (lensR - lensBorder - pt.y * libraryMagnifierZoom) + 'px) scale(' + libraryMagnifierZoom + ')';
  if (els.badge) els.badge.textContent = libraryMagnifierZoom + '\u00D7';
  const overChrome = libraryMagnifierOverChrome(pt.x, pt.y);
  els.dot.style.transform = 'translate3d(' + (pt.x - 23 / bz) + 'px,' + (pt.y - 23 / bz) + 'px,0)';
  els.dot.style.display = overChrome ? 'none' : 'block';
}
function libraryMagnifierSetPoint(x, y, touch) {
  libraryMagnifierPoint = { x: x, y: y };
  libraryMagnifierTouch = !!touch;
  // One placement per frame with the latest finger position: touch
  // moves can arrive faster than the phone can paint, and queueing
  // a placement for each one left the lens zooming an old place.
  if (!libraryMagnifierRaf) {
    libraryMagnifierRaf = requestAnimationFrame(() => {
      libraryMagnifierRaf = null;
      libraryMagnifierPlace();
    });
  }
}
function libraryMagnifierSync() {
  libraryMagnifierChromeCache = null;
  if (!libraryMagnifierActive()) { libraryMagnifierHide(); return; }
  libraryMagnifierEnsure();
  if (libraryMagnifierCloneKey !== libraryMagnifierKey()) libraryMagnifierBuild();
  libraryMagnifierPlace();
}
function libraryMagnifierSet(z) {
  libraryMagnifierZoom = [1.5, 2, 3, 4].includes(Number(z)) ? Number(z) : 2;
  // Selecting a zoom closes the zoom popup ; the
  // Magnifier tool and lens stay on at the chosen zoom.
  libraryEditorPanel = null;
  libraryEditorRender();
  libraryMagnifierPlace();
}
window.libraryMagnifierSet = libraryMagnifierSet;
function libraryEditorLoad() {
  const c = document.getElementById('ann-pen-canvas'); if (!c) return;
  const key = libraryEditorKey();
  if (libraryEditorCurrentKey && libraryEditorCurrentKey !== key) { libraryEmojiCommit(); libraryEditorSave(); }
  libraryEditorCurrentKey = key;
  libraryLaserClear();
  libraryMagnifierCloneKey = null;
  const ctx = c.getContext('2d');
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, c.width, c.height);
  // Same page: keep the stacks already in memory (close/reopen).
  // A different one: load that page's own saved history.
  if (libraryEditorStacksKey !== key) libraryEditorLoadHistory(key);
  let saved = null;
  try { saved = localStorage.getItem(libraryEditorCurrentKey); } catch (e) {}
  if (saved) {
    // The saved marks load asynchronously. Anything drawn (or the blank
    // canvas saved by the create-then-close path after a reload) must
    // not wipe them: merge current canvas ink over the saved image and
    // save the merged result .
    libraryEditorLoadPending = key;
    const img = new Image();
    img.onload = () => {
      if (libraryEditorCurrentKey !== key) return;
      const keep = document.createElement('canvas');
      keep.width = c.width; keep.height = c.height;
      keep.getContext('2d').drawImage(c, 0, 0);
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      ctx.drawImage(keep, 0, 0);
      libraryEditorLoadPending = null;
      libraryEditorSave();
      if (libraryMagnifierActive()) libraryMagnifierScheduleRefresh();
    };
    img.onerror = () => { if (libraryEditorLoadPending === key) libraryEditorLoadPending = null; };
    img.src = saved;
  }
  c.style.display = '';
  c.style.pointerEvents = libraryPenOn ? (libraryEditorTool === 'pointer' ? 'none' : '') : 'none';
  libraryEditorApplyCursor(c);
}
function libraryEditorBeforePage() { libraryEmojiCommit(); if (document.getElementById('ann-pen-canvas')) libraryEditorSave(); }
function libraryEditorAfterPage() {
  libraryMagnifierCloneKey = null;
  if (libraryMagnifierActive()) libraryMagnifierScheduleRefresh();
  let saved = null;
  try { saved = localStorage.getItem(libraryEditorKey()); } catch (e) {}
  if (!document.getElementById('ann-pen-canvas') && !libraryEditorCanvasEl) {
    if (!saved && !libraryPenOn) { libraryEditorCurrentKey = libraryEditorKey(); return; }
    libraryTogglePen(); libraryTogglePen();
  }
  // The canvas may have been created in another view (body level, above
  // everything) or detached by a re-render; always re-home it for the
  // current view before loading marks .
  if (typeof libraryEditorPlaceCanvas === 'function') libraryEditorPlaceCanvas();
  libraryEditorLoad();
}
function libraryEditorSnapshot() {
  const c = document.getElementById('ann-pen-canvas'); if (!c) return;
  if (!libraryEditorStacksKey) libraryEditorStacksKey = libraryEditorCurrentKey || libraryEditorKey();
  libraryUndoStack.push(c.toDataURL()); if (libraryUndoStack.length > 30) libraryUndoStack.shift();
  libraryRedoStack = [];
  libraryEditorHistoryDirty = true; libraryEditorSaveHistory();
}
function libraryEditorRestore(url) {
  const c = document.getElementById('ann-pen-canvas'); if (!c) return;
  const ctx = c.getContext('2d'); const img = new Image();
  img.onload = () => { ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.clearRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0); libraryEditorSave(); if (libraryMagnifierActive()) libraryMagnifierScheduleRefresh(); };
  img.src = url;
}
function libraryEditorUndo() {
  libraryEmojiCommit();
  const c = document.getElementById('ann-pen-canvas'); if (!c || !libraryUndoStack.length) return;
  libraryRedoStack.push(c.toDataURL()); if (libraryRedoStack.length > 30) libraryRedoStack.shift();
  libraryEditorRestore(libraryUndoStack.pop());
  libraryEditorHistoryDirty = true; libraryEditorSaveHistory();
}
window.libraryEditorUndo = libraryEditorUndo;
function libraryEditorRedo() {
  libraryEmojiCommit();
  const c = document.getElementById('ann-pen-canvas'); if (!c || !libraryRedoStack.length) return;
  libraryUndoStack.push(c.toDataURL()); if (libraryUndoStack.length > 30) libraryUndoStack.shift();
  libraryEditorRestore(libraryRedoStack.pop());
  libraryEditorHistoryDirty = true; libraryEditorSaveHistory();
}
window.libraryEditorRedo = libraryEditorRedo;
function libraryEditorIcon(path, size) {
  const px = size || 17;
  return '<svg width="' + px + '" height="' + px + '" style="width:calc(' + px + 'px/var(--bz,1));height:calc(' + px + 'px/var(--bz,1))" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="' + path + '"/></svg>';
}
function libraryEditorShapeIcon(icon) {
  // Most shapes are a single path; a few (smiley, exclamation,
  // question) need filled dots, so they carry full SVG inner markup.
  if (icon.charAt(0) !== '<') return libraryEditorIcon(icon, 20);
  return '<svg width="20" height="20" style="width:calc(20px/var(--bz,1));height:calc(20px/var(--bz,1))" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">' + icon + '</svg>';
}
function libraryEditorBarPos() {
  try { const p = JSON.parse(localStorage.getItem('ann-editor-bar-pos') || 'null'); if (p && (p.side === 'left' || p.side === 'right')) return p; } catch (e) {}
  return { side: 'left', top: null };
}
function libraryEditorMovedPos() {
  try { const p = JSON.parse(localStorage.getItem('ann-editor-bar-moved') || 'null'); if (p && typeof p.x === 'number' && typeof p.y === 'number') return p; } catch (e) {}
  return null;
}
let libraryEditorBarEl = null;
let libraryEditorCanvasEl = null, libraryEditorSpotEl = null, libraryEditorLaserEl = null;
function libraryVisualRect() {
  // Mobile pinch zoom does not change devicePixelRatio or the layout
  // viewport; it only scales and pans the visual viewport. Fixed chrome
  // must counter-scale by visualViewport.scale and sit inside the visual
  // rect, or it grows and drifts on the phone .
  const vv = window.visualViewport;
  if (!vv) return { x: 0, y: 0, w: innerWidth, h: innerHeight, scale: 1 };
  return { x: vv.offsetLeft || 0, y: vv.offsetTop || 0, w: vv.width || innerWidth, h: vv.height || innerHeight, scale: vv.scale || 1 };
}
function libraryEditorFloatCss(x, y) {
  // x/y are unzoomed screen coordinates; the bar keeps one physical size
  // and place whatever the zoom, like the pen button and side bar.
  const z = libraryPenFabZoom(), pz = libraryPageZoom(), v = libraryVisualRect();
  const cx = Math.max(4, Math.min(innerWidth * pz - 44, x));
  const cy = Math.max(4, Math.min(innerHeight * pz - 60, y));
  return 'position:fixed;left:' + (v.x + cx / z) + 'px;top:' + (v.y + cy / z) + 'px;right:auto;transform:none;z-index:203;max-height:' + Math.max(80, v.h - 24 / z) + 'px;overflow-y:auto;background:rgba(255,255,255,.97);border:1px solid #E8E6DF;border-radius:calc(12px/var(--bz,1));box-shadow:0 6px 20px rgba(14,77,69,.14);display:' + (libraryPenOn ? 'flex' : 'none') + ';flex-direction:column;align-items:center;gap:calc(1px/var(--bz,1));padding:calc(4px/var(--bz,1)) calc(3px/var(--bz,1));touch-action:none';
}
function libraryBarsZoomVar(el) { if (el) el.style.setProperty('--bz', libraryPenFabZoom()); }
function libraryEmojiPickerOverlay(f, v, z) {
  // The bulk picker is wider than the space beside the toolbar on a
  // phone, so on narrow screens it overlays from the left edge like a
  // normal popup; the back arrow returns to the small panel.
  if (!f || f.id !== 'ann-editor-emoji-flyout' || libraryEditorPanel !== 'emoji' || libraryEmojiView !== 'picker' || innerWidth >= 700) return false;
  f.style.left = (v.x + 8 / z) + 'px'; f.style.right = 'auto'; f.style.bottom = 'auto';
  f.style.top = (v.y + 8 / z) + 'px';
  return true;
}
function libraryEditorPlaceFlyouts() {
  const bar = libraryEditorBarEl || document.getElementById('ann-pen-bar');
  if (!bar) return;
  const flyouts = ['ann-editor-pen-flyout', 'ann-editor-shape-flyout', 'ann-editor-emoji-flyout', 'ann-editor-laser-flyout', 'ann-editor-magnifier-flyout'].map(id => document.getElementById(id)).filter(Boolean);
  const v = libraryVisualRect(), z = libraryPenFabZoom(), pz = libraryPageZoom();
  const offR = innerWidth - (v.x + v.w), offB = innerHeight - (v.y + v.h);
  if (bar.dataset.mode === 'slot') {
    flyouts.forEach(f => {
      libraryBarsZoomVar(f);
      if (libraryEmojiPickerOverlay(f, v, z)) return;
      f.style.left = 'auto';
      f.style.right = 'calc(' + offR + 'px + clamp(calc(44px/var(--bz,1)),calc(12vw/var(--bz,1)),calc(60px/var(--bz,1))) + 8px/var(--bz,1))';
      f.style.top = 'auto';
      f.style.bottom = 'calc(' + offB + 'px + 24px/var(--bz,1) + env(safe-area-inset-bottom))';
    });
    return;
  }
  if (bar.dataset.mode === 'float') {
    const r = bar.getBoundingClientRect();
    flyouts.forEach(f => {
      libraryBarsZoomVar(f);
      if (libraryEmojiPickerOverlay(f, v, z)) return;
      f.style.bottom = 'auto';
      f.style.top = (v.y + Math.max(8, Math.min(innerHeight * pz - 380, r.top * z)) / z) + 'px';
      if (r.left * z > innerWidth * pz / 2) { f.style.left = 'auto'; f.style.right = (offR + (innerWidth * pz - r.left * z + 8) / z) + 'px'; }
      else { f.style.right = 'auto'; f.style.left = (v.x + (r.right * z + 8) / z) + 'px'; }
    });
  }
}
function libraryEditorPlaceBar() {
  if (typeof AppState !== 'undefined' && AppState.activeNav !== 'library' && !(typeof HostState !== 'undefined' && HostState.shareMode)) {
    const bar0 = libraryEditorBarEl || document.getElementById('ann-pen-bar');
    if (bar0) bar0.style.display = 'none';
    const c0 = document.getElementById('ann-pen-canvas') || libraryEditorCanvasEl;
    if (c0) c0.style.display = 'none';
    const spot0 = document.getElementById('ann-editor-spotlight') || libraryEditorSpotEl;
    if (spot0) spot0.style.display = 'none';
    const laser0 = libraryLaserCanvas();
    if (laser0) laser0.style.display = 'none';
    libraryMagnifierHide();
    return;
  }
  // Every navigation/render path that re-homes the bar must also
  // re-home the canvas, or a canvas created in another view stays at
  // body level above the whole reader .
  if (typeof libraryEditorPlaceCanvas === 'function') libraryEditorPlaceCanvas();
  const bar = libraryEditorBarEl || document.getElementById('ann-pen-bar');
  if (!bar) return;
  libraryEditorBarEl = bar;
  const slot = document.getElementById('ann-editor-slot');
  const divider = document.getElementById('ann-editor-divider');
  const moved = libraryEditorMovedPos();
  if (slot && !moved) {
    // Default home: inside the reader side bar, in the empty space above
    // the page box and zoom controls .
    // The drag handle stays visible so the bar can be pulled out and
    // moved anywhere; double-tap on the handle returns it here.
    if (bar.parentNode !== slot) slot.insertBefore(bar, slot.firstChild);
    bar.dataset.mode = 'slot';
    bar.style.cssText = 'position:static;max-height:none;overflow:visible;background:transparent;border:none;box-shadow:none;display:' + (libraryPenOn ? 'flex' : 'none') + ';flex-direction:column;align-items:center;gap:calc(1px/var(--bz,1));padding:0;touch-action:none';
    libraryBarsZoomVar(bar);
    if (divider) divider.style.display = libraryPenOn ? 'block' : 'none';
    libraryEditorPlaceFlyouts();
    return;
  }
  if (bar.parentNode !== document.body) document.body.appendChild(bar);
  if (divider) divider.style.display = 'none';
  if (moved) {
    bar.dataset.mode = 'float';
    bar.style.cssText = libraryEditorFloatCss(moved.x, moved.y);
    libraryBarsZoomVar(bar);
    libraryEditorPlaceFlyouts();
    return;
  }
  if (bar.dataset.mode !== 'default') {
    bar.dataset.mode = 'default';
    bar.style.cssText = 'position:fixed;left:calc(10px/var(--bz,1));top:50%;transform:translateY(-50%);z-index:203;max-height:calc(100dvh - 24px/var(--bz,1));overflow-y:auto;background:rgba(255,255,255,.97);border:1px solid #E8E6DF;border-radius:calc(12px/var(--bz,1));box-shadow:0 6px 20px rgba(14,77,69,.14);display:' + (libraryPenOn ? 'flex' : 'none') + ';flex-direction:column;align-items:center;gap:calc(1px/var(--bz,1));padding:calc(4px/var(--bz,1)) calc(3px/var(--bz,1));touch-action:none';
    ['ann-editor-pen-flyout', 'ann-editor-shape-flyout', 'ann-editor-emoji-flyout', 'ann-editor-laser-flyout', 'ann-editor-magnifier-flyout'].forEach(id => {
      const f = document.getElementById(id); if (!f) return;
      f.style.right = 'auto'; f.style.bottom = 'auto';
    });
    const penFly = document.getElementById('ann-editor-pen-flyout');
    if (penFly) penFly.style.top = '12%';
    const shapeFly = document.getElementById('ann-editor-shape-flyout');
    if (shapeFly) shapeFly.style.top = '24%';
    const emojiFly = document.getElementById('ann-editor-emoji-flyout');
    if (emojiFly) emojiFly.style.top = '10%';
    const laserFly0 = document.getElementById('ann-editor-laser-flyout');
    if (laserFly0) laserFly0.style.top = '42%';
    const magFly0 = document.getElementById('ann-editor-magnifier-flyout');
    if (magFly0) magFly0.style.top = '52%';
  }
  libraryBarsZoomVar(bar);
  libraryEditorApplyPos();
}
window.libraryEditorPlaceBar = libraryEditorPlaceBar;
function libraryEditorApplyPos() {
  const bar = libraryEditorBarEl || document.getElementById('ann-pen-bar'); if (!bar) return;
  if (bar.dataset.mode === 'slot') return;
  const moved = libraryEditorMovedPos();
  if (moved) {
    bar.dataset.mode = 'float';
    bar.style.cssText = libraryEditorFloatCss(moved.x, moved.y);
    libraryBarsZoomVar(bar);
    libraryEditorPlaceFlyouts();
    return;
  }
  libraryBarsZoomVar(bar);
  const z = libraryPenFabZoom(), pz = libraryPageZoom(), v = libraryVisualRect();
  const offR = innerWidth - (v.x + v.w);
  const p = libraryEditorBarPos();
  bar.style.left = p.side === 'left' ? (v.x + 10 / z) + 'px' : 'auto';
  bar.style.right = p.side === 'right' ? (offR + 10 / z) + 'px' : 'auto';
  bar.style.maxHeight = Math.max(80, v.h - 24 / z) + 'px';
  if (p.top != null) { bar.style.top = (v.y + Math.max(8, Math.min(innerHeight * pz - 80, p.top)) / z) + 'px'; bar.style.transform = 'none'; }
  else { bar.style.top = (v.y + v.h / 2) + 'px'; bar.style.transform = 'translateY(-50%)'; }
  ['ann-editor-pen-flyout', 'ann-editor-shape-flyout', 'ann-editor-emoji-flyout', 'ann-editor-laser-flyout', 'ann-editor-magnifier-flyout'].forEach((id, i) => {
    const f = document.getElementById(id); if (!f) return;
    libraryBarsZoomVar(f);
    if (libraryEmojiPickerOverlay(f, v, z)) return;
    f.style.left = p.side === 'left' ? (v.x + 54 / z) + 'px' : 'auto';
    f.style.right = p.side === 'right' ? (offR + 54 / z) + 'px' : 'auto';
    f.style.bottom = 'auto';
    f.style.top = (v.y + v.h * [0.12, 0.24, 0.10, 0.42, 0.52][i]) + 'px';
  });
}
function libraryEditorResetBarPos() {
  try { localStorage.removeItem('ann-editor-bar-moved'); localStorage.removeItem('ann-editor-bar-pos'); } catch (e) {}
  libraryEditorPlaceBar();
}
window.libraryEditorResetBarPos = libraryEditorResetBarPos;
let libraryEditorBarDrag = null, libraryEditorHandleTapAt = 0;
document.addEventListener('pointerdown', e => {
  const h = e.target.closest && e.target.closest('[data-editor-drag]'); if (!h) return;
  const bar = document.getElementById('ann-pen-bar'); if (!bar) return;
  const r = bar.getBoundingClientRect();
  const z = libraryPenFabZoom();
  libraryEditorBarDrag = { dx: e.clientX * z - r.left * z, dy: e.clientY * z - r.top * z, sx: e.clientX, sy: e.clientY, left: r.left * z, top: r.top * z, w: r.width * z, moved: false };
  e.preventDefault();
});
document.addEventListener('pointermove', e => {
  if (!libraryEditorBarDrag) return;
  const bar = document.getElementById('ann-pen-bar'); if (!bar) return;
  const d = libraryEditorBarDrag;
  if (!d.moved) {
    if (Math.abs(e.clientX - d.sx) + Math.abs(e.clientY - d.sy) <= 6 / libraryPenFabZoom()) return;
    d.moved = true;
    // Pull the bar out of the side bar slot and float it where it was.
    if (bar.parentNode !== document.body) document.body.appendChild(bar);
    bar.dataset.mode = 'float';
    const divider = document.getElementById('ann-editor-divider');
    if (divider) divider.style.display = 'none';
    bar.style.cssText = libraryEditorFloatCss(d.left, d.top);
    libraryBarsZoomVar(bar);
  }
  const z = libraryPenFabZoom(), pz = libraryPageZoom(), v = libraryVisualRect();
  bar.style.left = (v.x + Math.max(4, Math.min(innerWidth * pz - d.w - 4, e.clientX * z - d.dx)) / z) + 'px';
  bar.style.top = (v.y + Math.max(4, Math.min(innerHeight * pz - 60, e.clientY * z - d.dy)) / z) + 'px';
  libraryEditorPlaceFlyouts();
});
function libraryEditorBarDragEnd(e, cancelled) {
  if (!libraryEditorBarDrag) return;
  const d = libraryEditorBarDrag;
  libraryEditorBarDrag = null;
  const bar = document.getElementById('ann-pen-bar');
  if (d.moved && bar) {
    const r = bar.getBoundingClientRect();
    const z = libraryPenFabZoom();
    try { localStorage.setItem('ann-editor-bar-moved', JSON.stringify({ x: r.left * z, y: r.top * z })); } catch (err) {}
    libraryEditorHandleTapAt = 0;
    libraryEditorPlaceFlyouts();
    return;
  }
  if (cancelled) return;
  const now = Date.now();
  if (now - libraryEditorHandleTapAt < 350) {
    libraryEditorHandleTapAt = 0;
    libraryEditorResetBarPos();
  } else {
    libraryEditorHandleTapAt = now;
  }
}
document.addEventListener('pointerup', e => libraryEditorBarDragEnd(e, false));
document.addEventListener('pointercancel', e => libraryEditorBarDragEnd(e, true));
document.addEventListener('dblclick', e => {
  if (e.target.closest && e.target.closest('[data-editor-drag]')) libraryEditorResetBarPos();
});
let libraryPenFabDrag = null, libraryPenFabSuppressUntil = 0;
// The pen button must keep one size and place whatever the browser zoom
// . Page zoom scales every CSS pixel, so the button is
// counter-scaled by the zoom factor and its position is kept in unzoomed
// coordinates. Zoom is measured against the devicePixelRatio first seen
// on this device (stored), so it also holds after a reload while zoomed.
function libraryPageZoom() {
  const dpr = window.devicePixelRatio || 1;
  // outerWidth is the OS window width and does not shrink with page zoom,
  // innerWidth does, so their ratio estimates the zoom level itself. It
  // seeds the baseline correctly even if the first load happens while
  // zoomed, and a ratio near 1 (back at 100%) heals a wrong baseline.
  const ratio = (window.outerWidth && innerWidth) ? window.outerWidth / innerWidth : 1;
  let base = null;
  try {
    base = Number(localStorage.getItem('ann-pen-fab-dpr-base')) || null;
    if (!base) {
      base = dpr / (ratio > 1.08 ? ratio : 1);
      localStorage.setItem('ann-pen-fab-dpr-base', String(base));
    } else if (ratio >= 0.98 && ratio <= 1.03 && Math.abs(dpr / base - 1) > 0.02) {
      base = dpr;
      localStorage.setItem('ann-pen-fab-dpr-base', String(base));
    }
  } catch (e) { base = base || dpr; }
  return Math.max(0.2, Math.min(5, dpr / base));
}
function libraryPenFabZoom() {
  // Total counter-scale: PC page zoom (devicePixelRatio) times mobile
  // pinch zoom (visualViewport.scale). Either alone left the other
  // device growing.
  return Math.max(0.2, Math.min(8, libraryPageZoom() * libraryVisualRect().scale));
}
function libraryPenFabPos() {
  try {
    const p = JSON.parse(localStorage.getItem('ann-editor-fab-pos-v2') || 'null');
    if (p && typeof p.x === 'number' && typeof p.y === 'number') return p;
  } catch (e) {}
  return null;
}
function libraryPenFabPlayerBar() { return !!document.querySelector('.ann-player-bar'); }
function libraryPenFabStyle() {
  const z = libraryPenFabZoom(), pz = libraryPageZoom(), v = libraryVisualRect();
  const scale = 'transform:scale(' + (1 / z) + ')';
  const p = libraryPenFabPos();
  // Quran reader : pen sits clear above the player
  // bar and Lesson button, never tucked under the pill.
  const quran = libraryPenFabPlayerBar();
  if (p) {
    const x = Math.max(4, Math.min(innerWidth * pz - 52, p.x));
    const maxY = quran ? innerHeight * pz - 250 : innerHeight * pz - 52;
    const y = Math.max(4, Math.min(maxY, p.y));
    return 'left:' + (v.x + x / z) + 'px;top:' + (v.y + y / z) + 'px;bottom:auto;transform-origin:top left;' + scale;
  }
  return 'left:' + (v.x + 16 / z) + 'px;bottom:' + (innerHeight - (v.y + v.h) + (quran ? 202 : 104) / z) + 'px;transform-origin:bottom left;' + scale;
}
function libraryPenFabSync() {
  const b = document.getElementById('ann-pen-fab');
  if (!b || libraryPenFabDrag) return;
  const z = libraryPenFabZoom(), pz = libraryPageZoom(), v = libraryVisualRect();
  const p = libraryPenFabPos();
  b.style.transform = 'scale(' + (1 / z) + ')';
  const quran = libraryPenFabPlayerBar();
  if (p) {
    b.style.left = (v.x + Math.max(4, Math.min(innerWidth * pz - 52, p.x)) / z) + 'px';
    b.style.top = (v.y + Math.max(4, Math.min(quran ? innerHeight * pz - 250 : innerHeight * pz - 52, p.y)) / z) + 'px';
    b.style.bottom = 'auto';
    b.style.transformOrigin = 'top left';
  } else {
    b.style.left = (v.x + 16 / z) + 'px';
    b.style.top = 'auto';
    b.style.bottom = (innerHeight - (v.y + v.h) + (quran ? 202 : 104) / z) + 'px';
    b.style.transformOrigin = 'bottom left';
  }
}
window.addEventListener('resize', libraryPenFabSync);
if (window.visualViewport) { window.visualViewport.addEventListener('resize', libraryPenFabSync); window.visualViewport.addEventListener('scroll', libraryPenFabSync); }
// Side bar and editor toolbar keep one physical size under browser zoom
// too : every size in them is divided by --bz, and this
// sync refreshes --bz and re-places the floating editor bar on zoom.
function librarySideBarTransform() {
  // Pinch zoom pans the visual viewport inside the layout viewport, so
  // the in-flow side bar would sit off-screen at the layout right edge.
  // Shift it to the visual right/bottom edge; its sizes are already
  // counter-scaled by --bz, so it stays one physical size and place.
  const v = libraryVisualRect();
  const dx = (v.x + v.w) - innerWidth, dy = (v.y + v.h) - innerHeight;
  return (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) ? 'translate(' + dx + 'px,' + dy + 'px)' : '';
}
function libraryBarsZoomSync() {
  const side = document.getElementById('ann-side-bar');
  libraryBarsZoomVar(side);
  if (side) side.style.transform = librarySideBarTransform();
  // Zoom/resize changes the side bar's layout width and place; the
  // canvas clip and bitmap must follow at once, or the right side
  // of the page stays clipped by the old measurements and pen /
  // highlighter strokes there do nothing . In
  // slot mode placeBar is not called below, so this cannot rely on
  // it re-homing the canvas.
  if (typeof libraryEditorPlaceCanvas === 'function') libraryEditorPlaceCanvas();
  libraryPenFabSync();
  const bar = libraryEditorBarEl || document.getElementById('ann-pen-bar');
  if (!bar) return;
  libraryBarsZoomVar(bar);
  if (libraryEditorBarDrag) return;
  if (bar.dataset.mode && bar.dataset.mode !== 'slot') libraryEditorPlaceBar();
  else libraryEditorPlaceFlyouts();
}
window.addEventListener('resize', libraryBarsZoomSync);
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', libraryBarsZoomSync);
  window.visualViewport.addEventListener('scroll', libraryBarsZoomSync);
}
function libraryPenFabDown(e) {
  const b = e.currentTarget, r = b.getBoundingClientRect();
  const z = libraryPenFabZoom();
  libraryPenFabDrag = { dx: e.clientX * z - r.left * z, dy: e.clientY * z - r.top * z, sx: e.clientX, sy: e.clientY, x: r.left * z, y: r.top * z, moved: false, el: b };
}
window.libraryPenFabDown = libraryPenFabDown;
document.addEventListener('pointermove', e => {
  if (!libraryPenFabDrag) return;
  if (Math.abs(e.clientX - libraryPenFabDrag.sx) + Math.abs(e.clientY - libraryPenFabDrag.sy) > 6) libraryPenFabDrag.moved = true;
  if (!libraryPenFabDrag.moved) return;
  const b = libraryPenFabDrag.el;
  const z = libraryPenFabZoom(), pz = libraryPageZoom(), v = libraryVisualRect();
  libraryPenFabDrag.x = Math.max(4, Math.min(innerWidth * pz - 52, e.clientX * z - libraryPenFabDrag.dx));
  libraryPenFabDrag.y = Math.max(4, Math.min(innerHeight * pz - 52, e.clientY * z - libraryPenFabDrag.dy));
  b.style.left = (v.x + libraryPenFabDrag.x / z) + 'px';
  b.style.top = (v.y + libraryPenFabDrag.y / z) + 'px';
  b.style.bottom = 'auto';
  b.style.transformOrigin = 'top left';
  b.style.transform = 'scale(' + (1 / z) + ')';
});
document.addEventListener('pointerup', () => {
  if (!libraryPenFabDrag) return;
  if (libraryPenFabDrag.moved) {
    try { localStorage.setItem('ann-editor-fab-pos-v2', JSON.stringify({ x: libraryPenFabDrag.x, y: libraryPenFabDrag.y })); } catch (e) {}
    libraryPenFabSuppressUntil = Date.now() + 350;
  }
  libraryPenFabDrag = null;
});
function libraryPenFabClick() {
  if (Date.now() < libraryPenFabSuppressUntil) return;
  libraryTogglePen();
}
window.libraryPenFabClick = libraryPenFabClick;
function libraryEditorOverChrome(x, y) {
  // True when the point is over editor chrome (side bar, header, pen
  // button, floating toolbar or flyouts). Touch pointers are captured
  // by the canvas, so move events keep targeting the canvas even over
  // the toolbar; the stroke must break there by coordinates, not by
  // event target .
  const ids = ['ann-side-bar', 'ann-side-panel', 'ann-pen-fab', 'ann-lesson-btn', 'ann-pen-bar', 'ann-editor-pen-flyout', 'ann-editor-shape-flyout', 'ann-editor-emoji-flyout', 'ann-editor-laser-flyout', 'ann-editor-magnifier-flyout', 'ann-editor-textbox'];
  const pill = document.querySelector('.library-player');
  if (pill) { const r = pill.getBoundingClientRect(); if (r.width && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return true; }
  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el || el.offsetParent === null && getComputedStyle(el).position !== 'fixed') continue;
    const r = el.getBoundingClientRect();
    if (r.width && r.height && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return true;
  }
  const side = document.getElementById('ann-side-bar');
  if (side && typeof HostState !== 'undefined' && (HostState.view === 'reader' || HostState.view === 'reader' || HostState.view === 'reader2' || HostState.view === 'book')) {
    const head = side.parentElement && side.parentElement.parentElement && side.parentElement.parentElement.firstElementChild;
    if (head) { const r = head.getBoundingClientRect(); if (y >= r.top && y <= r.bottom) return true; }
  }
  return false;
}
function libraryEditorPlaceCanvas() {
  const c = document.getElementById('ann-pen-canvas') || libraryEditorCanvasEl; if (!c) return;
  libraryEditorCanvasEl = c;
  // Keep the bitmap matched to the current viewport. The canvas is
  // created once at the size the window had then; after a browser
  // zoom or window resize the old bitmap/clip left a dead strip on
  // the right side of the reader where pen and highlighter strokes
  // never landed . Marks are preserved across the
  // resize, drawn back at the same coordinates.
  if (c.width !== innerWidth || c.height !== innerHeight) {
    const keep = document.createElement('canvas');
    keep.width = c.width; keep.height = c.height;
    keep.getContext('2d').drawImage(c, 0, 0);
    c.width = innerWidth; c.height = innerHeight;
    const ctx = c.getContext('2d');
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.drawImage(keep, 0, 0);
  }
  const spot = document.getElementById('ann-editor-spotlight') || libraryEditorSpotEl;
  if (spot) libraryEditorSpotEl = spot;
  const laserC = libraryLaserCanvas();
  if (laserC) {
    libraryEditorLaserEl = laserC;
    if (laserC.width !== innerWidth || laserC.height !== innerHeight) { laserC.width = innerWidth; laserC.height = innerHeight; libraryLaserKick(); }
    laserC.style.display = '';
  }
  const side = document.getElementById('ann-side-bar');
  const root = (side && typeof HostState !== 'undefined' && (HostState.view === 'reader' || HostState.view === 'reader' || HostState.view === 'reader2' || HostState.view === 'book') && side.parentElement) ? side.parentElement.parentElement : null;
  if (root) {
    // Canvas lives inside the reader stacking context, below the side bar:
    // marks show on the page, but the toolbar/side bar stay on top, receive
    // every click, and can never be drawn over. It is also clipped off
    // the header and side bar, so it cannot paint or take touches there
    // even while a stroke is captured by the canvas.
    if (c.parentNode !== root) root.appendChild(c);
    c.style.position = 'absolute'; c.style.inset = '0'; c.style.zIndex = '40';
    const head = root.firstElementChild;
    // Clip from the actual rectangles, not assumed widths: the side
    // bar counter-scales with zoom and shifts with pinch pan, so a
    // width measured earlier clips a strip of page on the right.
    const rootR = root.getBoundingClientRect();
    const headH = head ? Math.max(0, head.getBoundingClientRect().bottom - rootR.top) : 0;
    const sideInset = Math.max(0, rootR.right - side.getBoundingClientRect().left);
    c.style.clipPath = 'inset(' + headH + 'px ' + sideInset + 'px 0 0)';
    if (spot) { if (spot.parentNode !== root) root.appendChild(spot); spot.style.position = 'absolute'; spot.style.inset = '0'; spot.style.zIndex = '39'; spot.style.clipPath = c.style.clipPath; }
    if (laserC) { if (laserC.parentNode !== root) root.appendChild(laserC); laserC.style.position = 'absolute'; laserC.style.inset = '0'; laserC.style.zIndex = '41'; laserC.style.clipPath = c.style.clipPath; }
    side.style.position = 'relative'; side.style.zIndex = '60'; side.style.pointerEvents = 'auto';
    if (head) { head.style.position = 'relative'; head.style.zIndex = '60'; head.style.background = '#fff'; head.style.pointerEvents = 'auto'; }
    const fab = document.getElementById('ann-pen-fab');
    if (fab) { fab.style.zIndex = '70'; fab.style.pointerEvents = 'auto'; }
  } else {
    if (c.parentNode !== document.body) document.body.appendChild(c);
    c.style.position = 'fixed'; c.style.inset = '0'; c.style.zIndex = '200';
    const panel = document.getElementById('ann-side-panel');
    const panelInset = panel ? Math.max(0, innerWidth - panel.getBoundingClientRect().left) : 0;
    c.style.clipPath = panelInset ? 'inset(0 ' + panelInset + 'px 0 0)' : '';
    if (spot) { if (spot.parentNode !== document.body) document.body.appendChild(spot); spot.style.position = 'fixed'; spot.style.inset = '0'; spot.style.zIndex = '199'; spot.style.clipPath = c.style.clipPath; }
    if (laserC) { if (laserC.parentNode !== document.body) document.body.appendChild(laserC); laserC.style.position = 'fixed'; laserC.style.inset = '0'; laserC.style.zIndex = '201'; laserC.style.clipPath = c.style.clipPath; }
  }
}
function libraryEditorCursorCss() {
  // Small pen cursor for pen, highlighter and laser : Signature-based, tip at
  // the hotspot with the selected colour on the tip. Shapes get
  // the plus (crosshair) cursor so the shape corner is exact
  // . Pointer keeps the normal cursor (canvas
  // pointer-events are off) and text keeps the I-beam.
  const svgCursor = (svg, x, y) => 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") ' + x + ' ' + y + ', crosshair';
  if (libraryEditorTool === 'shape') return 'crosshair';
  if (libraryEditorTool === 'pen' || libraryEditorTool === 'highlighter' || libraryEditorTool === 'laser') {
    const raw = libraryEditorTool === 'highlighter' ? libraryHighlightColor : libraryEditorTool === 'laser' ? libraryLaserColor : libraryPenColor;
    const col = /^#[0-9a-fA-F]{3,8}$/.test(raw || '') ? raw : '#E11D48';
    return svgCursor('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="#222">' + LIBRARY_FLUENT_ICONS.pen + '</g><circle cx="3.4" cy="17.6" r="2.1" fill="' + col + '" stroke="#fff" stroke-width="1"/></svg>', 3, 18);
  }
  if (libraryEditorTool === 'eraser') {
    return svgCursor('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="#222">' + LIBRARY_FLUENT_ICONS.eraser + '</g></svg>', 4, 20);
  }
  if (libraryEditorTool === 'text') return 'text';
  if (libraryEditorTool === 'emoji') return 'pointer';
  if (libraryEditorTool === 'spotlight' || libraryEditorTool === 'magnifier') return 'none';
  return 'crosshair';
}
function libraryEditorApplyCursor(c) { if (c) c.style.cursor = libraryEditorCursorCss(); }
function libraryEditorRender() {
  const bar = libraryEditorBarEl || document.getElementById('ann-pen-bar'); if (!bar) return;
  libraryEditorBarEl = bar;
  libraryMagnifierEnsure();
  const toolBtn = (tool, label, inner) => '<button type="button" onclick="libraryEditorSetTool(\'' + tool + '\')" title="' + label + '" aria-label="' + label + '" aria-pressed="' + (libraryEditorTool === tool ? 'true' : 'false') + '" style="width:calc(32px/var(--bz,1));height:calc(32px/var(--bz,1));border:none;border-radius:calc(8px/var(--bz,1));display:flex;align-items:center;justify-content:center;cursor:pointer;background:' + (libraryEditorTool === tool ? '#0E4D45' : 'transparent') + ';color:' + (libraryEditorTool === tool ? '#fff' : '#55625C') + '">' + inner + '</button>';
  bar.innerHTML = '<div data-editor-drag="1" title="Drag to move. Double-tap to reset" style="width:calc(32px/var(--bz,1));height:calc(26px/var(--bz,1));margin-bottom:calc(3px/var(--bz,1));display:flex;align-items:center;justify-content:center;cursor:grab;touch-action:none;color:#9AA5A0"><svg width="18" height="12" style="width:calc(18px/var(--bz,1));height:calc(12px/var(--bz,1))" viewBox="0 0 16 10" fill="currentColor"><circle cx="4" cy="2.5" r="1.4"/><circle cx="8" cy="2.5" r="1.4"/><circle cx="12" cy="2.5" r="1.4"/><circle cx="4" cy="7.5" r="1.4"/><circle cx="8" cy="7.5" r="1.4"/><circle cx="12" cy="7.5" r="1.4"/></svg></div>'
    + toolBtn('pen', 'Pen', libraryFluentIcon('pen'))
    + toolBtn('highlighter', 'Highlighter', libraryFluentIcon('highlighter'))
    + toolBtn('eraser', 'Eraser', libraryFluentIcon('eraser'))
    + toolBtn('pointer', 'Pointer', libraryFluentIcon('pointer'))
    + toolBtn('text', 'Text', libraryFluentIcon('text'))
    + toolBtn('shape', 'Shapes', libraryFluentIcon('shapes'))
    + toolBtn('emoji', 'Emojis', libraryFluentIcon('emoji'))
    + toolBtn('spotlight', 'Spotlight', libraryFluentIcon('spotlight'))
    + toolBtn('laser', 'Laser', '<svg width="20" height="20" style="width:calc(20px/var(--bz,1));height:calc(20px/var(--bz,1))" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17c3.5-6 6-6 8.5-1.5C13.5 20 16 20 18 16"/><circle cx="20.6" cy="13.4" r="1.5" fill="currentColor" stroke="none"/><path d="M20.6 8.6v1.6M17.2 10.2l1.1 1.1M23.2 10.2l-1.1 1.1" stroke-width="1.5"/></svg>')
    + toolBtn('magnifier', 'Magnifier', '<svg width="20" height="20" style="width:calc(20px/var(--bz,1));height:calc(20px/var(--bz,1))" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.3 15.3L21 21"/><path d="M10.5 7.8v5.4M7.8 10.5h5.4" stroke-width="1.6"/></svg>')
    + '<div style="width:calc(22px/var(--bz,1));border-top:1px solid #ECE9E2;margin:calc(4px/var(--bz,1)) 0"></div>'
    + '<button type="button" onclick="libraryEditorUndo()" title="Undo" style="width:calc(32px/var(--bz,1));height:calc(32px/var(--bz,1));border:none;border-radius:calc(8px/var(--bz,1));background:transparent;color:#55625C;cursor:pointer;display:flex;align-items:center;justify-content:center">' + libraryEditorIcon('M9 7L5 11l4 4M5 11h9a5 5 0 015 5v1', 20) + '</button>'
    + '<button type="button" onclick="libraryEditorRedo()" title="Redo" style="width:calc(32px/var(--bz,1));height:calc(32px/var(--bz,1));border:none;border-radius:calc(8px/var(--bz,1));background:transparent;color:#55625C;cursor:pointer;display:flex;align-items:center;justify-content:center">' + libraryEditorIcon('M15 7l4 4-4 4M19 11h-9a5 5 0 00-5 5v1', 20) + '</button>'
    + '<button type="button" onclick="libraryPenClear()" title="Clear all" style="width:calc(32px/var(--bz,1));height:calc(32px/var(--bz,1));border:none;border-radius:calc(8px/var(--bz,1));background:transparent;color:#55625C;cursor:pointer;display:flex;align-items:center;justify-content:center">' + libraryFluentIcon('clear') + '</button>'
    + '<button type="button" onclick="libraryTogglePen()" title="Close" style="width:calc(32px/var(--bz,1));height:calc(32px/var(--bz,1));border:none;border-radius:calc(8px/var(--bz,1));background:transparent;color:#55625C;cursor:pointer;display:flex;align-items:center;justify-content:center">' + libraryFluentIcon('close') + '</button>';
  const penFly = document.getElementById('ann-editor-pen-flyout');
  if (penFly) {
    penFly.style.display = (libraryPenOn && (libraryEditorPanel === 'pen' || libraryEditorPanel === 'highlighter')) ? 'block' : 'none';
    const lightCols = ['#FFFFFF', '#F1C40F', '#FFC107', '#8BC34A', '#00BCD4'];
    if (libraryEditorPanel === 'highlighter') {
      // Special highlight colours in front, then every pen colour and
      // the colour wheel, with opacity and weight below . No heading or instruction text.
      const hlSwatch = c => '<button type="button" onclick="libraryHighlightSet(\'' + c + '\')" title="' + c + '" style="width:calc(30px/var(--bz,1));height:calc(30px/var(--bz,1));border:1px solid rgba(0,0,0,.12);border-radius:calc(3px/var(--bz,1));background:' + c + ';cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;color:' + (lightCols.includes(c) || LIBRARY_HIGHLIGHT_COLORS.includes(c) ? '#222' : '#fff') + '">' + (libraryHighlightColor === c ? '<svg width="16" height="16" style="width:calc(16px/var(--bz,1));height:calc(16px/var(--bz,1))" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>' : '') + '</button>';
      penFly.innerHTML = '<div style="display:grid;grid-template-columns:repeat(6,calc(30px/var(--bz,1)));gap:calc(6px/var(--bz,1))">'
        + LIBRARY_HIGHLIGHT_COLORS.map(hlSwatch).join('')
        + '</div><div style="height:1px;background:#E5E5E5;margin:calc(10px/var(--bz,1)) 0"></div>'
        + '<div style="display:grid;grid-template-columns:repeat(6,calc(30px/var(--bz,1)));gap:calc(6px/var(--bz,1))">'
        + LIBRARY_EDITOR_COLORS.map(hlSwatch).join('')
        + '<label title="Any colour" style="width:calc(30px/var(--bz,1));height:calc(30px/var(--bz,1));border-radius:calc(3px/var(--bz,1));background:conic-gradient(red,orange,yellow,green,blue,purple,red);border:1px solid rgba(0,0,0,.12);cursor:pointer;display:block;overflow:hidden"><input type="color" value="' + (/^#[0-9a-fA-F]{6}$/.test(libraryHighlightColor) ? libraryHighlightColor : '#FFE000') + '" oninput="libraryHighlightSet(this.value, true)" onchange="libraryHighlightSet(this.value, true)" style="opacity:0;width:100%;height:100%;cursor:pointer;padding:0;border:none"></label>'
        + '</div><div style="font-size:calc(14px/var(--bz,1));color:#222;margin:calc(14px/var(--bz,1)) 0 calc(6px/var(--bz,1))">Opacity</div><div style="display:flex;align-items:center;gap:calc(10px/var(--bz,1))"><input type="range" min="10" max="100" value="' + Math.round(libraryHighlightOpacity * 100) + '" oninput="libraryHighlightSetOpacity(this.value)" title="Opacity" style="flex:1;accent-color:#555;height:calc(4px/var(--bz,1));cursor:pointer;min-width:0"><span id="library-highlight-opacity-val" style="font-size:calc(13px/var(--bz,1));color:#222;min-width:calc(38px/var(--bz,1));text-align:right">' + Math.round(libraryHighlightOpacity * 100) + '%</span></div>'
        + '<div style="font-size:calc(14px/var(--bz,1));color:#222;margin:calc(14px/var(--bz,1)) 0 calc(6px/var(--bz,1))">Line thickness</div><div style="display:flex;align-items:center;gap:calc(10px/var(--bz,1))"><input type="range" min="8" max="48" step="1" value="' + libraryHighlightWeight + '" oninput="libraryHighlightSetWeight(this.value)" title="Line thickness" style="flex:1;accent-color:#555;height:calc(4px/var(--bz,1));cursor:pointer;min-width:0"><span id="library-highlight-weight-val" style="font-size:calc(13px/var(--bz,1));color:#222;min-width:calc(38px/var(--bz,1));text-align:right">' + libraryHighlightWeight + ' pt</span></div>'
        + '<div style="min-height:calc(34px/var(--bz,1));display:flex;align-items:center;justify-content:center;margin-top:calc(8px/var(--bz,1))"><div id="library-highlight-band" style="width:100%;height:calc(' + libraryHighlightWeight + 'px/var(--bz,1));background:' + libraryHighlightColor + ';opacity:' + libraryHighlightOpacity + ';border-radius:calc(4px/var(--bz,1))"></div></div>';
    } else penFly.innerHTML = '<div style="font-size:calc(14px/var(--bz,1));color:#222;margin-bottom:calc(10px/var(--bz,1))">Pen colour</div><div style="display:grid;grid-template-columns:repeat(6,calc(30px/var(--bz,1)));gap:calc(6px/var(--bz,1))">'
      + LIBRARY_EDITOR_COLORS.map(c => '<button type="button" onclick="libraryPenSet(\'' + c + '\')" title="' + c + '" style="width:calc(30px/var(--bz,1));height:calc(30px/var(--bz,1));border:1px solid rgba(0,0,0,.12);border-radius:calc(3px/var(--bz,1));background:' + c + ';cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;color:' + (lightCols.includes(c) ? '#222' : '#fff') + '">' + (libraryPenColor === c ? '<svg width="16" height="16" style="width:calc(16px/var(--bz,1));height:calc(16px/var(--bz,1))" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>' : '') + '</button>').join('')
      + '<label title="Any colour" style="width:calc(30px/var(--bz,1));height:calc(30px/var(--bz,1));border-radius:calc(3px/var(--bz,1));background:conic-gradient(red,orange,yellow,green,blue,purple,red);border:1px solid rgba(0,0,0,.12);cursor:pointer;display:block;overflow:hidden"><input type="color" value="' + libraryPenColor + '" oninput="libraryPenSet(this.value, true)" onchange="libraryPenSet(this.value, true)" style="opacity:0;width:100%;height:100%;cursor:pointer;padding:0;border:none"></label>'
      + '</div><div style="font-size:calc(14px/var(--bz,1));color:#222;margin:calc(14px/var(--bz,1)) 0 calc(6px/var(--bz,1))">Opacity</div><div style="display:flex;align-items:center;gap:calc(10px/var(--bz,1))"><input type="range" min="10" max="100" value="' + Math.round(libraryEditorOpacity * 100) + '" oninput="libraryEditorSetOpacity(this.value)" title="Opacity" style="flex:1;accent-color:#555;height:calc(4px/var(--bz,1));cursor:pointer"><span id="ann-editor-opacity-val" style="font-size:calc(13px/var(--bz,1));color:#222;min-width:calc(38px/var(--bz,1));text-align:right">' + Math.round(libraryEditorOpacity * 100) + '%</span></div>'
      + '<div style="font-size:calc(14px/var(--bz,1));color:#222;margin:calc(16px/var(--bz,1)) 0 calc(6px/var(--bz,1))">Line thickness</div><div style="display:flex;align-items:center;gap:calc(10px/var(--bz,1))"><span style="width:calc(20px/var(--bz,1));height:calc(20px/var(--bz,1));display:flex;align-items:center;justify-content:center;flex:none"><span id="ann-editor-weight-dot" style="display:block;width:calc(' + Math.min(20, libraryPenWidth) + 'px/var(--bz,1));height:calc(' + Math.min(20, libraryPenWidth) + 'px/var(--bz,1));border-radius:50%;background:' + libraryPenColor + '"></span></span><input type="range" min="1" max="16" step="0.5" value="' + libraryPenWidth + '" oninput="libraryEditorSetWeight(this.value)" title="Line thickness" style="flex:1;accent-color:#555;height:calc(4px/var(--bz,1));cursor:pointer"><span id="ann-editor-weight-val" style="font-size:calc(13px/var(--bz,1));color:#222;min-width:calc(38px/var(--bz,1));text-align:right">' + libraryPenWidth + ' pt</span></div>';
  }
  const shapeFly = document.getElementById('ann-editor-shape-flyout');
  if (shapeFly) {
    shapeFly.style.display = (libraryPenOn && libraryEditorPanel === 'shape') ? 'block' : 'none';
    // All nine arrow shapes together first, then the remaining
    // shapes .
    const shapes = [['arrow', 'Arrow', 'M5 19L19 5M10 5h9v9'],
      ['arrow-right', 'Arrow \u2192', 'M4 12h15M14 6l6 6-6 6'],
      ['block', 'Block arrow', 'M4 9h11V5l6 7-6 7v-4H4z'],
      ['double-arrow', 'Double arrow', 'M3 12h18M7 6l-4 6 4 6M17 6l4 6-4 6'],
      ['curved-arrow', 'Curved arrow', 'M4 20a9 9 0 0113-11M13 4l5 5-7 1'],
      ['curved-left', 'Curved left', 'M20 20a9 9 0 00-13-11M11 4l-5 5 7 1'],
      ['top-left', 'Top to left', 'M16.5 3.5C10 3.5 6 7.5 6 14.5M2.8 11L6 16.2 9.2 11'],
      ['top-right', 'Top to right', 'M7.5 3.5C14 3.5 18 7.5 18 14.5M14.8 11L18 16.2 21.2 11'],
      ['double-curved', 'Double curved', 'M4.5 18C7 7.5 17 7.5 19.5 18M1.8 12.6L4.5 19 9.2 15.2M22.2 12.6L19.5 19 14.8 15.2'],
      ['circle', 'Circle', 'M12 4a8 8 0 108 8 8 8 0 00-8-8z'], ['square', 'Square', 'M5 5h14v14H5z'], ['triangle', 'Triangle', 'M12 5l8 14H4z'], ['diamond', 'Diamond', 'M12 4l8 8-8 8-8-8z'], ['rounded', 'Rounded', 'M5 6h14a0 0 0 010 0v12H5zM5 6a3 3 0 013-3h8a3 3 0 013 3v12a3 3 0 01-3 3H8a3 3 0 01-3-3z'], ['rect', 'Rectangle', 'M4 8h16v8H4z'],
      ['star', 'Star', 'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z'],
      ['tick', 'Tick', 'M4 12.5l5 5L20 6.5'],
      ['cross', 'Cross', 'M6 6l12 12M18 6L6 18'],
      ['line', 'Line', 'M4 18L20 6'],
      ['bracket', 'Bracket {', 'M15 4h-3a3 3 0 00-3 3v2a3 3 0 01-3 3 3 3 0 013 3v2a3 3 0 003 3h3'],
      ['bracket-right', 'Bracket }', 'M9 4h3a3 3 0 013 3v2a3 3 0 003 3 3 3 0 00-3 3v2a3 3 0 01-3 3H9'],
      ['smiley', 'Smiley', '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r=".6" fill="currentColor"/><circle cx="15" cy="10" r=".6" fill="currentColor"/><path d="M8 14a5 5 0 008 0"/>'],
      ['thumbs', 'Thumbs up', 'M7 21V10M7 10l4-7c1.6 0 2.5 1.2 2.3 2.8L12.7 9H19a2 2 0 012 2.4l-1.2 7A2 2 0 0117.8 20H7M4 10h3v11H4z'],
      ['exclaim', 'Exclaim', '<path d="M12 4v11"/><circle cx="12" cy="19" r=".8" fill="currentColor"/>'],
      ['question', 'Question', '<path d="M9 9a3 3 0 116 0c0 2-3 2.5-3 5"/><circle cx="12" cy="19" r=".8" fill="currentColor"/>'],
      ['cloud', 'Cloud', 'M7 18a4 4 0 01-.6-7.95A5.5 5.5 0 0117 8.6 4.2 4.2 0 0117.5 18z'],
      ['oval', 'Oval', '<ellipse cx="12" cy="12" rx="9" ry="6"/>'],
      ['heart', 'Heart', 'M12 20s-7-4.6-9.3-9A5.2 5.2 0 0112 6.4 5.2 5.2 0 0121.3 11C19 15.4 12 20 12 20z'],
      ['underline', 'Underline', 'M5 5v7a7 7 0 0014 0V5M4 21h16'],
      ['crescent', 'Crescent', 'M20 14.5A8.5 8.5 0 1110.5 4a7 7 0 009.5 10.5z'],
      ['pentagon', 'Pentagon', 'M12 3l9 6.5-3.4 10.5H6.4L3 9.5z'],
      ['hexagon', 'Hexagon', 'M8 3h8l5 9-5 9H8l-5-9z'],
      ['speech', 'Speech', 'M4 5h16a1 1 0 011 1v9a1 1 0 01-1 1h-8l-5 4v-4H4a1 1 0 01-1-1V6a1 1 0 011-1z'],
      ['circle-tick', 'Circle tick', '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16.5 9"/>'],
      ['circle-cross', 'Circle cross', '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>'],
      ['flag', 'Flag', 'M5 21V4M5 5h12l-2.5 3.5L17 12H5'],
      ['book', 'Book', 'M12 6c-2-1.6-4.5-2-8-2v14c3.5 0 6 .4 8 2 2-1.6 4.5-2 8-2V4c-3.5 0-6 .4-8 2zM12 6v14'],
      ['sun', 'Sun', '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/>'],
      ['wave', 'Wave', 'M2 12c3-6 6-6 10 0s7 6 10 0'],
      ['dashed-circle', 'Dashed circle', '<circle cx="12" cy="12" r="9" stroke-dasharray="3.5 3"/>']];
    shapeFly.style.width = 'calc(232px/var(--bz,1))';
    shapeFly.style.maxWidth = 'calc(100vw - 60px/var(--bz,1))';
    shapeFly.style.background = '#fff';
    shapeFly.style.border = '1px solid #DDD';
    shapeFly.style.borderRadius = 'calc(12px/var(--bz,1))';
    shapeFly.style.padding = 'calc(10px/var(--bz,1))';
    shapeFly.style.boxShadow = '0 6px 24px rgba(0,0,0,.18)';
    shapeFly.style.boxSizing = 'border-box';
    const shapeCell = sh => {
      const on = libraryEditorShape === sh[0];
      return '<button type="button" onclick="libraryEditorSetShape(\'' + sh[0] + '\')" title="' + sh[1] + '" aria-label="' + sh[1] + '" style="border:none;border-radius:calc(8px/var(--bz,1));background:' + (on ? '#0E4D45' : 'transparent') + ';color:' + (on ? '#fff' : '#33524C') + ';cursor:pointer;display:flex;align-items:center;justify-content:center;height:calc(32px/var(--bz,1));padding:0;font-family:inherit">'
        + libraryEditorShapeIcon(sh[2]) + '</button>';
    };
    const shapeGrid = list => '<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:calc(4px/var(--bz,1))">'
      + list.map(shapeCell).join('') + '</div>';
    shapeFly.innerHTML = '<div style="max-height:calc(320px/var(--bz,1));overflow-y:auto">'
      + shapeGrid(shapes.slice(0, 9))
      + '<div style="height:1px;background:#E8E6DF;margin:calc(7px/var(--bz,1)) calc(2px/var(--bz,1))"></div>'
      + shapeGrid(shapes.slice(9))
      + '</div>';
  }
  const laserFly = document.getElementById('ann-editor-laser-flyout');
  if (laserFly) {
    laserFly.style.display = (libraryPenOn && libraryEditorPanel === 'laser') ? 'block' : 'none';
    // Zoom whiteboard colour panel, preview v1 exact: white rounded
    // card, 3 x 2 swatches, selected colour carries a white tick and
    // blue ring. No heading or extra text.
    const small = innerWidth <= 480;
    const sw = small ? 40 : 44, gap = small ? 10 : 12;
    laserFly.style.background = '#fff';
    laserFly.style.border = '1px solid #E3E1DA';
    laserFly.style.borderRadius = 'calc(' + (small ? 18 : 20) + 'px/var(--bz,1))';
    laserFly.style.padding = 'calc(' + (small ? 13 : 16) + 'px/var(--bz,1))';
    laserFly.style.boxShadow = '0 8px 28px rgba(0,0,0,.16)';
    laserFly.style.boxSizing = 'border-box';
    laserFly.innerHTML = '<div style="display:grid;grid-template-columns:repeat(3,calc(' + sw + 'px/var(--bz,1)));gap:calc(' + gap + 'px/var(--bz,1))">'
      + LIBRARY_LASER_COLORS.map(cc => {
          const on = libraryLaserColor === cc[1];
          return '<button type="button" onclick="libraryLaserSet(\'' + cc[1] + '\')" title="' + cc[0] + '" aria-label="' + cc[0] + '" style="width:calc(' + sw + 'px/var(--bz,1));height:calc(' + sw + 'px/var(--bz,1));border:none;border-radius:calc(9px/var(--bz,1));background:' + cc[1] + ';cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;color:#fff;'
            + (on ? 'box-shadow:0 0 0 calc(3px/var(--bz,1)) #fff,0 0 0 calc(5.5px/var(--bz,1)) #4B96F1' : '') + '">'
            + (on ? '<svg width="20" height="20" style="width:calc(20px/var(--bz,1));height:calc(20px/var(--bz,1))" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>' : '')
            + '</button>';
        }).join('')
      + '</div>';
  }
  const magFly = document.getElementById('ann-editor-magnifier-flyout');
  if (magFly) {
    magFly.style.display = (libraryPenOn && libraryEditorPanel === 'magnifier') ? 'flex' : 'none';
    // Preview v1 exact: white rounded card, 1.5x / 2x / 3x / 4x
    // buttons in a column, selected zoom solid teal. No heading.
    const small = innerWidth <= 480;
    magFly.style.flexDirection = 'column';
    magFly.style.gap = 'calc(6px/var(--bz,1))';
    magFly.style.background = '#fff';
    magFly.style.border = '1px solid #E3E1DA';
    magFly.style.borderRadius = 'calc(' + (small ? 14 : 16) + 'px/var(--bz,1))';
    magFly.style.padding = 'calc(' + (small ? 8 : 10) + 'px/var(--bz,1))';
    magFly.style.boxShadow = '0 8px 28px rgba(0,0,0,.16)';
    magFly.style.boxSizing = 'border-box';
    magFly.innerHTML = [1.5, 2, 3, 4].map(z => {
      const on = libraryMagnifierZoom === z;
      return '<button type="button" onclick="libraryMagnifierSet(' + z + ')" title="Zoom ' + z + 'x" aria-label="Zoom ' + z + 'x" data-zoom="' + z + '" style="width:calc(' + (small ? 46 : 52) + 'px/var(--bz,1));height:calc(' + (small ? 36 : 40) + 'px/var(--bz,1));border:1px solid ' + (on ? '#0E4D45' : '#E8E6DF') + ';border-radius:calc(10px/var(--bz,1));background:' + (on ? '#0E4D45' : '#fff') + ';color:' + (on ? '#fff' : '#33524C') + ';font-family:inherit;font-size:calc(' + (small ? 14 : 15) + 'px/var(--bz,1));font-weight:700;cursor:pointer;padding:0">' + z + '\u00D7</button>';
    }).join('');
  }
  libraryEditorRenderEmoji();
  const c = document.getElementById('ann-pen-canvas');
  if (c) { c.style.pointerEvents = (libraryPenOn && libraryEditorTool !== 'pointer') ? '' : 'none'; libraryEditorApplyCursor(c); }
  const spot = document.getElementById('ann-editor-spotlight');
  if (spot) spot.style.display = (libraryPenOn && libraryEditorTool === 'spotlight') ? 'block' : 'none';
  libraryEditorPlaceCanvas();
  libraryEditorPlaceBar();
  libraryMagnifierSync();
}
function libraryEditorSetTool(t) { if (t !== 'text') libraryEditorCommitText();
  if (t !== 'emoji') libraryEmojiCommit();
  // Magnifier is a toggle : clicking it again while
  // it is open turns it off and unselects it, back to Pointer, so the
  // lens and zoom panel both close. Other panel tools keep toggling
  // only their panel on a repeat click.
  if ((t === 'pen' || t === 'highlighter' || t === 'shape' || t === 'emoji' || t === 'laser') && libraryEditorTool === t) {
    libraryEditorPanel = libraryEditorPanel === t ? null : t;
    if (t === 'emoji' && libraryEditorPanel === 'emoji') libraryEmojiView = 'small';
  } else if (t !== 'pointer' && libraryEditorTool === t) {
    libraryEditorTool = 'pointer';
    libraryEditorPanel = null;
  } else {
    libraryEditorTool = t;
    libraryEditorPanel = (t === 'pen' || t === 'highlighter' || t === 'shape' || t === 'emoji' || t === 'laser' || t === 'magnifier') ? t : null;
    if (t === 'emoji') libraryEmojiView = 'small';
  }
  libraryPenErase = libraryEditorTool === 'eraser';
  if (libraryEditorTool === 'magnifier') libraryMagnifierCloneKey = null;
  libraryEditorRender();
}
window.libraryEditorSetTool = libraryEditorSetTool;
function libraryEditorSetWeight(v) { libraryPenWidth = Math.max(1, Math.min(16, Number(v) || 1)); const d = document.getElementById('ann-editor-weight-dot'); if (d) { const px = 'calc(' + Math.min(20, libraryPenWidth) + 'px/var(--bz,1))'; d.style.width = px; d.style.height = px; } const el = document.getElementById('ann-editor-weight-val'); if (el) el.textContent = libraryPenWidth + ' pt'; }
window.libraryEditorSetWeight = libraryEditorSetWeight;
function libraryEditorSetShape(s) { libraryEditorShape = s; libraryEditorPanel = null; libraryEditorRender(); }
window.libraryEditorSetShape = libraryEditorSetShape;
function libraryLaserSet(v) { libraryLaserColor = v; libraryEditorApplyCursor(document.getElementById('ann-pen-canvas')); libraryEditorRender(); }
window.libraryLaserSet = libraryLaserSet;
// Emojis tool : a separate tool
// beside Shapes. Send with effect plays a short celebration over the
// page and saves nothing; a normal emoji is placed on the page, can be
// dragged and resized while selected, then commits into the same canvas
// marks as pen and shapes, so save, undo, eraser and clear all apply.
// Every emoji is a glossy colour IMAGE, never emoji-font text: on his
// PC the font rendered flat black-outline glyphs and some emojis were
// empty boxes. Images are Twemoji (CC-BY 4.0, twitter/twemoji via the
// jdecked fork on jsDelivr), chosen over Microsoft Fluent 3D because
// Fluent PNGs are about 30 KB each with name-folder paths that cannot
// be mapped reliably for every emoji, while Twemoji files are under
// 1 KB and map deterministically from codepoints. Country flags are
// real flag images (flagcdn.com, public domain) for the same reason.
// The bulk picker data is a separate file loaded only when the picker
// first opens, so app.js stays lean.
const LIBRARY_EMOJI_IMG_BASE = 'https://cdn.jsdelivr.net/gh/jdecked/twemoji@16.0.1/assets/72x72/';
const LIBRARY_EMOJI_REACTIONS = ['\u{1F44F}', '\u{1F44D}', '\u2764\uFE0F', '\u{1F602}', '\u{1F62E}', '\u{1F389}'];
const LIBRARY_EMOJI_REACTION_NAMES = ['Clap', 'Thumbs up', 'Heart', 'Laughing', 'Surprised', 'Party'];
const LIBRARY_EMOJI_ANIMATED = ['\u{1F44F}', '\u{1F44D}', '\u2764\uFE0F', '\u{1F602}', '\u{1F62E}', '\u{1F389}', '\u{1F44B}', '\u{1F680}', '\u{1F388}', '\u{1F525}', '\u2728', '\u{1F4AF}'];
const LIBRARY_EMOJI_EFFECTS = [
  ['balloon', '\u{1F388}', 'Balloon', '#E3EDFB', 'rise'], ['rocket', '\u{1F680}', 'Rocket', '#E9E4F8', 'fly'],
  ['thumbs', '\u{1F44D}', 'Thumbs up', '#FFF0D6', 'burst'], ['laughing', '\u{1F602}', 'Laughing', '#FFF0D6', 'burst'],
  ['party', '\u{1F389}', 'Party', '#FBE7F1', 'fall'], ['heart', '\u2764\uFE0F', 'Heart', '#FDE3E3', 'rise'],
  ['clap', '\u{1F44F}', 'Clap', '#FFF0D6', 'burst'], ['star', '\u2B50', 'Star burst', '#FFF0D6', 'burst'],
  ['fireworks', '\u{1F386}', 'Fireworks', '#E3EDFB', 'burst'], ['confetti', '\u{1F38A}', 'Confetti', '#E9E4F8', 'fall'],
  ['trophy', '\u{1F3C6}', 'Trophy', '#FFF0D6', 'burst'], ['flower', '\u{1F338}', 'Flower', '#FBE7F1', 'fall'],
  ['moon', '\u{1F319}', 'Moon and star', '#E3EDFB', 'rise'], ['book', '\u{1F4D6}', 'Book sparkle', '#E0F2F1', 'rise']
];
const LIBRARY_EMOJI_EXTRA_EFFECTS = [
  ['raise', '\u270B', 'Raise hand', '#FFF0D6', 'burst'], ['break', '\u23F3', 'Be right back', '#E3EDFB', 'burst']
];
const LIBRARY_EMOJI_TABS = [
  ['Animated', '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'],
  ['Recent', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'],
  ['Smileys', '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r=".6" fill="currentColor"/><circle cx="15.5" cy="10" r=".6" fill="currentColor"/><path d="M7.5 14.5c1.2 1.6 2.8 2.4 4.5 2.4s3.3-.8 4.5-2.4"/>'],
  ['Animals', '<circle cx="7" cy="8" r="1.8"/><circle cx="12" cy="6" r="1.8"/><circle cx="17" cy="8" r="1.8"/><path d="M12 11c3 0 5.5 2.4 5.5 5 0 1.9-1.5 3-3.4 3-1.3 0-2.9 0-4.2 0C7.5 19 6 17.9 6 16c0-2.6 2.5-5 6-5z"/>'],
  ['Food', '<path d="M5 10a7 7 0 0 1 14 0z"/><path d="M4 14h16"/><path d="M5 18a7 3.5 0 0 0 14 0z"/>'],
  ['Activities', '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.5 5.5c4 3.5 9 3.5 13 0M5.5 18.5c4-3.5 9-3.5 13 0"/>'],
  ['Travel', '<path d="M3 12l18-7-5 7 5 7z"/><path d="M16 12H8l-2 6"/>'],
  ['Objects', '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3z"/>'],
  ['Symbols', '<path d="M6 4h12v12H6z"/><circle cx="12" cy="10" r="3"/><path d="M4 20h16"/>'],
  ['Flags', '<path d="M5 21V4"/><path d="M5 4h13l-2.5 4L18 12H5"/>']
];
const LIBRARY_EMOJI_SKIN_OK = ['👍', '👎', '👏', '🙌', '✋', '🤚', '🖐️', '🖖', '👌', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '👇', '☝️', '✊', '👊', '🤛', '🤜', '👐', '🤲', '🙏', '💪', '👋', '✍️', '💅', '🤳', '🦵', '🦶', '👂', '👃'];
const LIBRARY_EMOJI_FLAG_CACHE = {};
const LIBRARY_EMOJI_IMG_CACHE = {};
function libraryEmojiEsc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
function libraryEmojiIsFlag(v) { return typeof v === 'string' && /^flag:[a-z]{2}(-[a-z]{3})?$/.test(v); }
function libraryEmojiFlagCode(v) { return String(v).slice(5); }
function libraryEmojiFlagUrl(code, w) { return 'https://flagcdn.com/w' + (w || 80) + '/' + code + '.png'; }
function libraryEmojiFlagImg(code, px, title) {
  const srcW = px > 40 ? 80 : 40;
  return '<img src="' + libraryEmojiFlagUrl(code, srcW) + '" alt="' + libraryEmojiEsc(title || code) + ' flag" loading="lazy" style="width:calc(' + px + 'px/var(--bz,1));height:calc(' + Math.round(px * 0.67) + 'px/var(--bz,1));object-fit:cover;background:#F1EEE6;border-radius:calc(3px/var(--bz,1));box-shadow:0 0 0 1px rgba(14,77,69,.18);display:block;pointer-events:none">';
}
function libraryEmojiImgUrl(value) {
  // Twemoji file names are the codepoints in hex joined with dashes;
  // the variation selector is dropped unless the emoji is a ZWJ
  // sequence, where it is part of the file name.
  const cps = Array.from(String(value)).map(c => c.codePointAt(0));
  const kept = cps.includes(0x200d) ? cps : cps.filter(c => c !== 0xfe0f);
  return LIBRARY_EMOJI_IMG_BASE + kept.map(c => c.toString(16)).join('-') + '.png';
}
function libraryEmojiGlyph(value, px, title) {
  if (libraryEmojiIsFlag(value)) return libraryEmojiFlagImg(libraryEmojiFlagCode(value), px, title);
  return '<img src="' + libraryEmojiImgUrl(value) + '" alt="' + libraryEmojiEsc(title || 'emoji') + '" loading="lazy" draggable="false" onerror="var b=this.closest(\'button\');if(b)b.style.display=\'none\';else this.remove()" style="width:calc(' + px + 'px/var(--bz,1));height:calc(' + px + 'px/var(--bz,1));display:block;pointer-events:none">';
}
function libraryEmojiWithSkin(base, ok) {
  if (!ok || !libraryEmojiSkin || libraryEmojiIsFlag(base)) return base;
  const chars = Array.from(base);
  if (!chars.length) return base;
  let rest = chars.slice(1).join('');
  if (rest.charAt(0) === '\ufe0f') rest = rest.slice(1);
  return chars[0] + libraryEmojiSkin + rest;
}
function libraryEmojiFreq() {
  try {
    const a = JSON.parse(localStorage.getItem('ann-editor-emoji-freq') || '[]');
    if (!Array.isArray(a)) return [];
    // Drop old country-flag emoji text: on Windows it renders as
    // regional-indicator letters, never as a flag.
    return a.filter(x => typeof x === 'string' && x !== '\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F' && !/[\u{1F1E6}-\u{1F1FF}\u{E0062}-\u{E007F}]/u.test(x));
  } catch (e) { return []; }
}
function libraryEmojiRecord(emoji) {
  if (/[\u{1F1E6}-\u{1F1FF}\u{E0062}-\u{E007F}]/u.test(String(emoji))) return;
  try {
    const a = libraryEmojiFreq().filter(x => x !== emoji);
    a.unshift(emoji);
    localStorage.setItem('ann-editor-emoji-freq', JSON.stringify(a.slice(0, 16)));
  } catch (e) { /* storage full: frequently used simply does not update */ }
}
function libraryEmojiSelect(base, skinOk, closePanel) {
  libraryEmojiBase = base;
  libraryEmojiSkinOk = !!skinOk && !libraryEmojiIsFlag(base);
  libraryEmojiSel = libraryEmojiWithSkin(base, libraryEmojiSkinOk);
  libraryEmojiImage(libraryEmojiSel);
  libraryEmojiRecord(base);
  if (closePanel) libraryEditorPanel = null;
  libraryEditorRender();
}
window.libraryEmojiSelect = libraryEmojiSelect;
function libraryEmojiPickReaction(i) {
  const base = LIBRARY_EMOJI_REACTIONS[i];
  libraryEmojiSelect(base, LIBRARY_EMOJI_SKIN_OK.includes(base), true);
}
window.libraryEmojiPickReaction = libraryEmojiPickReaction;
function libraryEmojiPickAnimated(i) {
  const base = LIBRARY_EMOJI_ANIMATED[i];
  libraryEmojiSelect(base, LIBRARY_EMOJI_SKIN_OK.includes(base), true);
}
window.libraryEmojiPickAnimated = libraryEmojiPickAnimated;
function libraryEmojiPickFreq(i) {
  const base = libraryEmojiFreq()[i];
  if (base) libraryEmojiSelect(base, LIBRARY_EMOJI_SKIN_OK.includes(base), true);
}
window.libraryEmojiPickFreq = libraryEmojiPickFreq;
function libraryEmojiPickItem(i) {
  if (!libraryEmojiData || !libraryEmojiData.items[i]) return;
  const it = libraryEmojiData.items[i];
  const name = it[1] || '';
  const skinOk = !!it[3] && !/handshake|holding hands|kiss|couple with heart|family/.test(name);
  libraryEmojiSelect(it[0], skinOk, true);
}
window.libraryEmojiPickItem = libraryEmojiPickItem;
function libraryEmojiQuick(kind) {
  if (kind === 'smaller' || kind === 'bigger') {
    libraryEmojiSetSize(libraryEmojiSize + (kind === 'bigger' ? 8 : -8));
    document.querySelectorAll('#ann-editor-emoji-flyout input[type="range"]').forEach(el => { el.value = libraryEmojiSize; });
    return;
  }
  const map = { tick: '✅', cross: '❌', coffee: '☕' };
  if (map[kind]) libraryEmojiSelect(map[kind], false, true);
}
window.libraryEmojiQuick = libraryEmojiQuick;
function libraryEmojiSetView(v) {
  libraryEmojiView = v;
  if (v === 'picker') { libraryEmojiQuery = ''; libraryEmojiLoadData(); }
  libraryEditorRender();
}
window.libraryEmojiSetView = libraryEmojiSetView;
function libraryEmojiSetCat(i) { libraryEmojiCat = i; libraryEmojiQuery = ''; libraryEditorRender(); }
window.libraryEmojiSetCat = libraryEmojiSetCat;
function libraryEmojiSetSkin(tone) {
  libraryEmojiSkin = tone || '';
  libraryEmojiSel = libraryEmojiWithSkin(libraryEmojiBase, libraryEmojiSkinOk);
  libraryEditorRender();
}
window.libraryEmojiSetSkin = libraryEmojiSetSkin;
function libraryEmojiCycleSkin() {
  const tones = ['', '🏻', '🏼', '🏽', '🏾', '🏿'];
  const i = tones.indexOf(libraryEmojiSkin);
  libraryEmojiSetSkin(tones[(i + 1) % tones.length]);
}
window.libraryEmojiCycleSkin = libraryEmojiCycleSkin;
function libraryEmojiSetSize(v) {
  libraryEmojiSize = Math.max(20, Math.min(96, Number(v) || 44));
  document.querySelectorAll('.library-emoji-size-val').forEach(el => { el.textContent = libraryEmojiSize + ' pt'; });
  if (libraryEmojiPlaced) {
    libraryEmojiPlaced.size = libraryEmojiSize;
    const el = document.getElementById('ann-editor-emoji-placed');
    if (el) {
      const img = el.querySelector('img');
      if (img) {
        img.style.height = libraryEmojiSize + 'px';
        img.style.width = libraryEmojiIsFlag(libraryEmojiPlaced.emoji) ? 'auto' : libraryEmojiSize + 'px';
      }
    }
  }
}
window.libraryEmojiSetSize = libraryEmojiSetSize;
function libraryEmojiLoadData() {
  if (libraryEmojiData || libraryEmojiLoading) return;
  libraryEmojiLoading = true;
  fetch(__annConfig.emojiDataUrl || 'emoji-data.json')
    .then(r => { if (!r.ok) throw new Error('emoji data ' + r.status); return r.json(); })
    .then(d => { libraryEmojiData = d; libraryEmojiLoading = false; if (libraryEditorPanel === 'emoji') libraryEditorRender(); })
    .catch(() => { libraryEmojiLoading = false; if (libraryEditorPanel === 'emoji') libraryEditorRender(); });
}
window.libraryEmojiLoadData = libraryEmojiLoadData;
function libraryEmojiSearch(v) {
  libraryEmojiQuery = String(v || '');
  const grid = document.getElementById('library-emoji-grid');
  if (grid) grid.innerHTML = libraryEmojiGridHtml();
}
window.libraryEmojiSearch = libraryEmojiSearch;
function libraryEmojiBtn(onclick, emoji, title, size) {
  const px = size || 38;
  const on = libraryEmojiBase === emoji;
  const glyphPx = libraryEmojiIsFlag(emoji) ? Math.round(px * 0.84) : 22;
  const label = title && title !== emoji ? title : 'Emoji';
  return '<button type="button" onclick="' + onclick + '" title="' + libraryEmojiEsc(label) + '" aria-label="' + libraryEmojiEsc(label) + '" style="width:calc(' + px + 'px/var(--bz,1));height:calc(' + px + 'px/var(--bz,1));border:none;border-radius:calc(10px/var(--bz,1));background:' + (on ? '#EEF3F1' : 'transparent') + ';outline:' + (on ? 'calc(2px/var(--bz,1)) solid #0E4D45' : 'none') + ';outline-offset:calc(-2px/var(--bz,1));cursor:pointer;padding:0;line-height:1;display:flex;align-items:center;justify-content:center">' + libraryEmojiGlyph(emoji, glyphPx, label) + '</button>';
}
function libraryEmojiSizeControls() {
  return '<span style="font-size:calc(12px/var(--bz,1));color:#5B6B67">Size</span>'
    + '<span title="Selected emoji" style="display:flex;align-items:center">' + libraryEmojiGlyph(libraryEmojiSel, libraryEmojiIsFlag(libraryEmojiSel) ? 30 : 22) + '</span>'
    + '<input type="range" min="20" max="96" step="2" value="' + libraryEmojiSize + '" oninput="libraryEmojiSetSize(this.value)" title="Size" aria-label="Emoji size" style="flex:1;accent-color:#0E4D45;min-width:calc(44px/var(--bz,1));cursor:pointer">'
    + '<span class="library-emoji-size-val" style="font-size:calc(12px/var(--bz,1));color:#5B6B67;min-width:calc(36px/var(--bz,1));text-align:right">' + libraryEmojiSize + ' pt</span>';
}
function libraryEmojiSizeRow() {
  return '<div style="display:flex;align-items:center;gap:calc(8px/var(--bz,1));margin-top:calc(10px/var(--bz,1));padding-top:calc(9px/var(--bz,1));border-top:1px solid #E8E6DF">'
    + libraryEmojiSizeControls() + '</div>';
}
function libraryEmojiGridHtml() {
  if (!libraryEmojiData) {
    return '<div style="padding:calc(18px/var(--bz,1));text-align:center;font-size:calc(13px/var(--bz,1));color:#5C6B66">'
      + (libraryEmojiLoading ? 'Loading emojis…' : 'Emojis could not load. <button type="button" onclick="libraryEmojiLoadData();libraryEditorRender()" style="border:1px solid #0E4D45;background:#fff;color:#0E4D45;border-radius:calc(8px/var(--bz,1));padding:calc(5px/var(--bz,1)) calc(10px/var(--bz,1));cursor:pointer;font-family:inherit">Try again</button>')
      + '</div>';
  }
  const items = libraryEmojiData.items;
  const grid = btns => '<div style="display:grid;grid-template-columns:repeat(8,calc(34px/var(--bz,1)));justify-content:space-between;gap:calc(2px/var(--bz,1))">' + btns + '</div>';
  const section = (label, inner) => inner
    ? '<div style="font-size:calc(12.5px/var(--bz,1));font-weight:600;color:#0E4D45;margin:calc(10px/var(--bz,1)) 0 calc(5px/var(--bz,1))">' + label + '</div>' + inner
    : '';
  const q = libraryEmojiQuery.trim().toLowerCase();
  if (q) {
    let flagRows = '', btns = '', nf = 0, n = 0;
    for (let i = 0; i < items.length && (n < 240 || nf < 60); i++) {
      const it = items[i];
      const hay = (it[1] + ' ' + (it[4] || '')).toLowerCase();
      if (hay.indexOf(q) === -1) continue;
      if (libraryEmojiIsFlag(it[0])) {
        if (nf >= 60) continue;
        const name = it[1].replace(/^flag: /, '');
        const on = libraryEmojiBase === it[0];
        flagRows += '<button type="button" onclick="libraryEmojiPickItem(' + i + ')" title="' + libraryEmojiEsc(it[1]) + '" aria-label="' + libraryEmojiEsc(it[1]) + '" style="display:flex;align-items:center;gap:calc(10px/var(--bz,1));width:100%;text-align:left;border:none;border-radius:calc(10px/var(--bz,1));background:' + (on ? '#EEF3F1' : 'transparent') + ';outline:' + (on ? 'calc(2px/var(--bz,1)) solid #0E4D45' : 'none') + ';outline-offset:calc(-2px/var(--bz,1));cursor:pointer;padding:calc(7px/var(--bz,1)) calc(8px/var(--bz,1));font-family:inherit">'
          + libraryEmojiFlagImg(libraryEmojiFlagCode(it[0]), 44, name)
          + '<span style="font-size:calc(14px/var(--bz,1));color:#173F39">' + libraryEmojiEsc(name) + '<small style="display:block;font-size:calc(11px/var(--bz,1));color:#7A8782;margin-top:calc(1px/var(--bz,1))">Flag</small></span></button>';
        nf++;
      } else if (n < 240) {
        btns += libraryEmojiBtn('libraryEmojiPickItem(' + i + ')', it[0], it[1], 34);
        n++;
      }
    }
    const inner = flagRows + (btns ? grid(btns) : '');
    return section('Search results', inner) || '<div style="padding:calc(18px/var(--bz,1));text-align:center;font-size:calc(13px/var(--bz,1));color:#5C6B66">No emojis found</div>';
  }
  let html = '';
  const animatedSection = () => section('Animated reactions', grid(LIBRARY_EMOJI_ANIMATED.map((e, i) => libraryEmojiBtn('libraryEmojiPickAnimated(' + i + ')', e, 'Animated reaction', 34)).join('')));
  const freqSection = () => {
    const freq = libraryEmojiFreq();
    return freq.length ? section('Frequently used', grid(freq.map((e, i) => libraryEmojiBtn('libraryEmojiPickFreq(' + i + ')', e, 'Frequently used', 34)).join(''))) : '';
  };
  if (libraryEmojiCat === 0) return animatedSection() + freqSection();
  if (libraryEmojiCat === 1) {
    return freqSection() || '<div style="padding:calc(18px/var(--bz,1));text-align:center;font-size:calc(13px/var(--bz,1));color:#5C6B66">No recent emojis yet</div>';
  }
  const dataCat = libraryEmojiCat - 2;
  if (dataCat === 0) html += animatedSection() + freqSection();
  let btns = '';
  for (let i = 0; i < items.length; i++) {
    if (items[i][2] === dataCat) btns += libraryEmojiBtn('libraryEmojiPickItem(' + i + ')', items[i][0], items[i][1], 34);
  }
  html += section(libraryEmojiData.cats[dataCat][0], grid(btns));
  return html;
}
function libraryEditorRenderEmoji() {
  const fly = document.getElementById('ann-editor-emoji-flyout');
  if (!fly) return;
  const open = libraryPenOn && libraryEditorPanel === 'emoji';
  fly.style.display = open ? 'block' : 'none';
  if (!open) return;
  fly.style.background = '#fff';
  fly.style.border = '1px solid #DDD';
  fly.style.borderRadius = 'calc(12px/var(--bz,1))';
  fly.style.boxShadow = '0 6px 24px rgba(0,0,0,.18)';
  fly.style.color = '#173F39';
  fly.style.boxSizing = 'border-box';
  const label = t => '<div style="text-align:center;color:#0E4D45;font-size:calc(13px/var(--bz,1));font-weight:600;position:relative">' + t + '</div>';
  const dotsBtn = (view, title, h) => '<button type="button" onclick="libraryEmojiSetView(\'' + view + '\')" title="' + title + '" aria-label="' + title + '" style="height:calc(' + (h || 40) + 'px/var(--bz,1));border:none;border-radius:calc(10px/var(--bz,1));background:#EEF3F1;color:#33524C;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center">' + libraryFluentIcon('more', 20) + '</button>';
  const backBtn = '<button type="button" onclick="libraryEmojiSetView(\'small\')" title="Back" aria-label="Back" style="width:calc(28px/var(--bz,1));height:calc(28px/var(--bz,1));flex:none;border:none;border-radius:calc(8px/var(--bz,1));background:#EEF3F1;color:#0E4D45;cursor:pointer;font-size:calc(15px/var(--bz,1));padding:0;display:flex;align-items:center;justify-content:center;font-family:inherit">‹</button>';
  if (libraryEmojiView === 'effects') {
    fly.style.width = 'calc(264px/var(--bz,1))';
    fly.style.maxWidth = 'calc(100vw - 60px/var(--bz,1))';
    fly.style.maxHeight = 'calc(100dvh - 24px/var(--bz,1))';
    fly.style.padding = 'calc(12px/var(--bz,1)) calc(10px/var(--bz,1)) calc(10px/var(--bz,1))';
    fly.innerHTML = '<div style="display:flex;align-items:center;gap:calc(8px/var(--bz,1))">' + backBtn
      + '<div style="flex:1">' + label('Send with effect') + '</div><span style="width:calc(28px/var(--bz,1))"></span></div>'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:calc(6px/var(--bz,1));margin-top:calc(8px/var(--bz,1))">'
      + LIBRARY_EMOJI_EFFECTS.map(fx => '<button type="button" onclick="libraryEmojiPlayEffect(\'' + fx[0] + '\')" title="' + fx[2] + '" aria-label="' + fx[2] + '" style="border:none;border-radius:calc(9px/var(--bz,1));background:#F3F5F4;cursor:pointer;display:flex;align-items:center;gap:calc(7px/var(--bz,1));padding:calc(7px/var(--bz,1)) calc(8px/var(--bz,1));text-align:left;font-size:calc(12px/var(--bz,1));color:#173F39;font-family:inherit">'
        + libraryEmojiGlyph(fx[1], 20)
        + '<span>' + fx[2] + '</span></button>').join('')
      + '</div>';
    return;
  }
  if (libraryEmojiView === 'picker') {
    fly.style.width = 'min(calc(320px/var(--bz,1)),calc(100vw - 16px/var(--bz,1)))';
    fly.style.maxWidth = 'calc(100vw - 16px/var(--bz,1))';
    fly.style.maxHeight = 'min(calc(520px/var(--bz,1)),calc(100dvh - 16px/var(--bz,1)))';
    fly.style.padding = 'calc(10px/var(--bz,1))';
    const tabBtn = (t, i) => {
      const on = libraryEmojiCat === i && !libraryEmojiQuery;
      return '<button type="button" onclick="libraryEmojiSetCat(' + i + ')" title="' + t[0] + '" aria-label="' + t[0] + '" style="flex:1;min-width:0;height:calc(30px/var(--bz,1));border:none;border-radius:calc(8px/var(--bz,1));background:transparent;box-shadow:' + (on ? 'inset 0 calc(-2.5px/var(--bz,1)) 0 #0E4D45' : 'none') + ';color:' + (on ? '#0E4D45' : '#7A8782') + ';cursor:pointer;padding:calc(5px/var(--bz,1));display:flex;align-items:center;justify-content:center">'
        + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="width:calc(19px/var(--bz,1));height:calc(19px/var(--bz,1));display:block">' + t[1] + '</svg></button>';
    };
    fly.innerHTML = '<div style="position:sticky;top:calc(-10px/var(--bz,1));background:#fff;padding:calc(10px/var(--bz,1)) 0 calc(5px/var(--bz,1));margin-top:calc(-10px/var(--bz,1));z-index:2">'
      + '<div style="display:flex;justify-content:space-between;gap:calc(1px/var(--bz,1));margin-bottom:calc(7px/var(--bz,1));border-bottom:1px solid #EFEBE0;padding-bottom:calc(3px/var(--bz,1))">'
      + LIBRARY_EMOJI_TABS.map(tabBtn).join('')
      + '</div>'
      + '<div style="display:flex;align-items:center;gap:calc(8px/var(--bz,1))">' + backBtn
      + '<div style="flex:1;min-width:0;display:flex;align-items:center;gap:calc(8px/var(--bz,1));background:#F7F7F7;border:1px solid #E8E6DF;border-radius:calc(999px/var(--bz,1));padding:0 calc(12px/var(--bz,1));height:calc(34px/var(--bz,1));box-sizing:border-box">'
      + '<span style="color:#7A8782;font-size:calc(15px/var(--bz,1))">\u2315</span>'
      + '<input type="search" value="' + libraryEmojiEsc(libraryEmojiQuery) + '" oninput="libraryEmojiSearch(this.value)" placeholder="Search Emoji" aria-label="Search Emoji" style="flex:1;min-width:0;border:none;outline:none;background:none;font-size:calc(13px/var(--bz,1));font-family:inherit;color:#173F39;padding:0">'
      + '</div></div></div>'
      + '<div id="library-emoji-grid">' + libraryEmojiGridHtml() + '</div>'
      + '<div style="position:sticky;bottom:calc(-10px/var(--bz,1));background:#fff;padding:calc(6px/var(--bz,1)) 0 calc(10px/var(--bz,1));margin:calc(6px/var(--bz,1)) 0 calc(-10px/var(--bz,1));display:flex;align-items:center;justify-content:flex-end;gap:calc(6px/var(--bz,1));border-top:1px solid #E8E6DF">'
      + '<span style="font-size:calc(12px/var(--bz,1));color:#5B6B67;white-space:nowrap">Skin tone:</span>'
      + '<button type="button" onclick="libraryEmojiCycleSkin()" title="Skin tone" aria-label="Skin tone" style="width:calc(32px/var(--bz,1));height:calc(32px/var(--bz,1));border:none;border-radius:calc(9px/var(--bz,1));background:transparent;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center">' + libraryEmojiGlyph('\u{1F44D}' + libraryEmojiSkin, 22, 'Skin tone') + '</button>'
      + '</div>';
    return;
  }
  fly.style.width = 'calc(264px/var(--bz,1))';
  fly.style.maxWidth = 'calc(100vw - 60px/var(--bz,1))';
  fly.style.maxHeight = 'calc(100dvh - 24px/var(--bz,1))';
  fly.style.padding = 'calc(12px/var(--bz,1)) calc(10px/var(--bz,1)) calc(10px/var(--bz,1))';
  const quickBtn = (kind, title, inner) => '<button type="button" onclick="libraryEmojiQuick(\'' + kind + '\')" title="' + title + '" aria-label="' + title + '" style="height:calc(34px/var(--bz,1));border:none;border-radius:calc(9px/var(--bz,1));background:#F3F5F4;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;color:#33524C;font-family:inherit">' + inner + '</button>';
  fly.innerHTML = '<div style="text-align:center;color:#0E4D45;font-size:calc(13px/var(--bz,1));font-weight:600;position:relative">Send with effect'
    + '<span title="Effect plays over the page and is not saved" style="position:absolute;right:0;top:0;width:calc(18px/var(--bz,1));height:calc(18px/var(--bz,1));border:1.5px solid #B9C6C1;border-radius:50%;color:#5B6B67;font-size:calc(11px/var(--bz,1));font-style:italic;font-family:Georgia,serif;display:flex;align-items:center;justify-content:center;box-sizing:border-box">i</span></div>'
    + '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:calc(5px/var(--bz,1));margin-top:calc(8px/var(--bz,1))">'
    + LIBRARY_EMOJI_EFFECTS.slice(0, 6).map(fx => '<button type="button" onclick="libraryEmojiPlayEffect(\'' + fx[0] + '\')" title="' + fx[2] + '" aria-label="' + fx[2] + '" style="height:calc(34px/var(--bz,1));border:none;border-radius:calc(9px/var(--bz,1));background:' + fx[3] + ';cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center">' + libraryEmojiGlyph(fx[1], 21, fx[2]) + '</button>').join('')
    + dotsBtn('effects', 'More effects', 34) + '</div>'
    + '<div style="text-align:center;color:#0E4D45;font-size:calc(13px/var(--bz,1));font-weight:600;margin:calc(12px/var(--bz,1)) 0 calc(7px/var(--bz,1))">Reactions</div>'
    + '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:calc(5px/var(--bz,1))">'
    + LIBRARY_EMOJI_REACTIONS.map((e, i) => '<button type="button" onclick="libraryEmojiPickReaction(' + i + ')" title="' + LIBRARY_EMOJI_REACTION_NAMES[i] + '" aria-label="' + LIBRARY_EMOJI_REACTION_NAMES[i] + '" style="width:100%;height:calc(36px/var(--bz,1));border:none;border-radius:calc(9px/var(--bz,1));background:' + (libraryEmojiBase === e ? '#EEF3F1' : 'transparent') + ';outline:' + (libraryEmojiBase === e ? 'calc(2px/var(--bz,1)) solid #0E4D45' : 'none') + ';outline-offset:calc(-2px/var(--bz,1));cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center">' + libraryEmojiGlyph(e, 24, LIBRARY_EMOJI_REACTION_NAMES[i]) + '</button>').join('')
    + dotsBtn('picker', 'More emojis', 36) + '</div>'
    + '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:calc(6px/var(--bz,1));margin-top:calc(9px/var(--bz,1))">'
    + quickBtn('tick', 'Correct mark', '<span style="width:calc(22px/var(--bz,1));height:calc(22px/var(--bz,1));border-radius:50%;background:#22A35A;color:#fff;display:flex;align-items:center;justify-content:center;font-size:calc(13px/var(--bz,1));font-weight:700">✓</span>')
    + quickBtn('cross', 'Wrong mark', '<span style="width:calc(22px/var(--bz,1));height:calc(22px/var(--bz,1));border-radius:50%;background:#D93A3A;color:#fff;display:flex;align-items:center;justify-content:center;font-size:calc(12px/var(--bz,1));font-weight:700">✕</span>')
    + quickBtn('smaller', 'Emoji smaller', '<span style="font-size:calc(13px/var(--bz,1));letter-spacing:calc(-2px/var(--bz,1));color:#5B6B67">◂◂</span>')
    + quickBtn('bigger', 'Emoji bigger', '<span style="font-size:calc(13px/var(--bz,1));letter-spacing:calc(-2px/var(--bz,1));color:#5B6B67">▸▸</span>')
    + quickBtn('coffee', 'Break', libraryEmojiGlyph('\u2615', 19, 'Break'))
    + '</div>'
    + LIBRARY_EMOJI_EXTRA_EFFECTS.map(fx => '<button type="button" onclick="libraryEmojiPlayEffect(\'' + fx[0] + '\')" title="' + fx[2] + '" aria-label="' + fx[2] + '" style="width:100%;height:calc(34px/var(--bz,1));border:none;border-radius:calc(9px/var(--bz,1));background:#F3F5F4;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:calc(7px/var(--bz,1));margin-top:calc(6px/var(--bz,1));font-size:calc(13px/var(--bz,1));font-weight:600;color:#173F39;font-family:inherit;padding:0">' + libraryEmojiGlyph(fx[1], 18, fx[2]) + '<span>' + fx[2] + '</span></button>').join('')
    + libraryEmojiSizeRow();
}
function libraryEmojiFlagImage(code) {
  if (!LIBRARY_EMOJI_FLAG_CACHE[code]) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = libraryEmojiFlagUrl(code, 320);
    LIBRARY_EMOJI_FLAG_CACHE[code] = img;
  }
  return LIBRARY_EMOJI_FLAG_CACHE[code];
}
function libraryEmojiImage(value) {
  if (libraryEmojiIsFlag(value)) return libraryEmojiFlagImage(libraryEmojiFlagCode(value));
  if (!LIBRARY_EMOJI_IMG_CACHE[value]) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = libraryEmojiImgUrl(value);
    LIBRARY_EMOJI_IMG_CACHE[value] = img;
  }
  return LIBRARY_EMOJI_IMG_CACHE[value];
}
function libraryEmojiPlace(x, y) {
  libraryEmojiCommit();
  const st = { x: x, y: y, size: libraryEmojiSize, emoji: libraryEmojiSel };
  libraryEmojiPlaced = st;
  const el = document.createElement('div');
  el.id = 'ann-editor-emoji-placed';
  el.title = 'Drag to move';
  const flag = libraryEmojiIsFlag(st.emoji);
  libraryEmojiImage(st.emoji);
  el.innerHTML = '<img src="' + (flag ? libraryEmojiFlagUrl(libraryEmojiFlagCode(st.emoji), 320) : libraryEmojiImgUrl(st.emoji)) + '" alt="" crossorigin="anonymous" draggable="false" style="height:' + st.size + 'px;width:' + (flag ? 'auto' : st.size + 'px') + ';display:block;' + (flag ? 'border-radius:4px;box-shadow:0 3px 8px rgba(14,77,69,.25);' : '') + 'pointer-events:none">';
  el.style.cssText = 'position:fixed;z-index:201;left:' + x + 'px;top:' + y + 'px;transform:translate(-50%,-50%);line-height:1;padding:4px;border:1.5px dashed #0E4D45;border-radius:8px;background:rgba(255,255,255,.35);cursor:move;touch-action:none;user-select:none;-webkit-user-select:none';
  el.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation();
    const sx = e.clientX - st.x, sy = e.clientY - st.y;
    const mv = ev => {
      if (libraryEditorOverChrome(ev.clientX, ev.clientY)) return;
      st.x = Math.max(8, Math.min(ev.clientX - sx, innerWidth - 8));
      st.y = Math.max(8, Math.min(ev.clientY - sy, innerHeight - 8));
      el.style.left = st.x + 'px'; el.style.top = st.y + 'px';
    };
    const up = () => { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up); };
    document.addEventListener('pointermove', mv);
    document.addEventListener('pointerup', up);
    document.addEventListener('pointercancel', up);
  });
  document.body.appendChild(el);
}
function libraryEmojiCommit() {
  const st = libraryEmojiPlaced;
  if (!st) return;
  libraryEmojiPlaced = null;
  const el = document.getElementById('ann-editor-emoji-placed');
  if (el) el.remove();
  const c = document.getElementById('ann-pen-canvas');
  if (!c) return;
  libraryEditorSnapshot();
  const ctx = c.getContext('2d');
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  const flag = libraryEmojiIsFlag(st.emoji);
  const draw = img => {
    const aspect = flag && img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1;
    const h = st.size, w = h * aspect;
    ctx.save();
    if (flag) { ctx.shadowColor = 'rgba(14,77,69,.25)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; }
    ctx.drawImage(img, st.x - w / 2, st.y - h / 2, w, h);
    ctx.restore();
    libraryEditorSave();
  };
  let img = libraryEmojiImage(st.emoji);
  if (img.complete && img.naturalWidth) draw(img);
  else {
    const retryOnce = () => {
      // One retry; if that fails too, save without the emoji rather
      // than ever drawing flat font text or an empty box.
      const retry = new Image();
      retry.crossOrigin = 'anonymous';
      retry.onload = () => {
        if (flag) LIBRARY_EMOJI_FLAG_CACHE[libraryEmojiFlagCode(st.emoji)] = retry;
        else LIBRARY_EMOJI_IMG_CACHE[st.emoji] = retry;
        draw(retry);
      };
      retry.onerror = () => libraryEditorSave();
      retry.src = flag ? libraryEmojiFlagUrl(libraryEmojiFlagCode(st.emoji), 80) : libraryEmojiImgUrl(st.emoji);
    };
    // An image that already failed before commit will never fire
    // onload/onerror again, so retry it straight away.
    if (img.complete) retryOnce();
    else { img.onload = () => draw(img); img.onerror = retryOnce; }
  }
}
window.libraryEmojiCommit = libraryEmojiCommit;
function libraryEmojiDiscard() {
  libraryEmojiPlaced = null;
  const el = document.getElementById('ann-editor-emoji-placed');
  if (el) el.remove();
}
function libraryEmojiPlayEffect(id) {
  if (!libraryPenOn) return;
  const fx = LIBRARY_EMOJI_EFFECTS.concat(LIBRARY_EMOJI_EXTRA_EFFECTS).find(f => f[0] === id);
  if (!fx) return;
  libraryEditorPanel = null;
  libraryEditorRender();
  const old = document.getElementById('ann-editor-effect');
  if (old) old.remove();
  if (libraryEmojiEffectTimer) clearTimeout(libraryEmojiEffectTimer);
  const wrap = document.createElement('div');
  wrap.id = 'ann-editor-effect';
  const sidePanel = document.getElementById('ann-side-panel') || document.getElementById('ann-side-bar');
  const sideInset = sidePanel ? Math.max(0, innerWidth - sidePanel.getBoundingClientRect().left) : 0;
  wrap.style.cssText = 'position:fixed;inset:0;right:' + sideInset + 'px;z-index:202;pointer-events:none;overflow:hidden';
  document.body.appendChild(wrap);
  const chars = fx[0] === 'party' || fx[0] === 'confetti' ? ['\u{1F389}', '\u{1F38A}', '\u2728', '\u2B50'] : [fx[1]];
  const count = 22;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('img');
    s.src = libraryEmojiImgUrl(chars[i % chars.length]);
    s.alt = '';
    s.draggable = false;
    const size = 20 + Math.random() * 22;
    s.style.cssText = 'position:absolute;left:0;top:0;width:' + size + 'px;height:' + size + 'px;will-change:transform,opacity';
    wrap.appendChild(s);
    const w = wrap.clientWidth || innerWidth, h = wrap.clientHeight || innerHeight;
    // Slow gentle motion (approved preview, 20 Dec 2026): pieces stay
    // inside the screen instead of flying off it, float for 3.4-3.9s
    // each (+ up to 250ms stagger, about 3.5-4s total), stay fully
    // visible until about 79%, then fade out with a slight shrink
    // over the last ~800ms. Nothing vanishes suddenly.
    let from, mid, to;
    const sway = Math.random() * 90 - 45, rot = Math.random() * 50 - 25;
    if (fx[4] === 'rise') {
      const x = 20 + Math.random() * Math.max(w - 70, 1);
      from = 'translate(' + x + 'px,' + (h - 10) + 'px) rotate(0deg) scale(.7)';
      mid = 'translate(' + (x + sway * .5) + 'px,' + (h * .48) + 'px) rotate(' + (rot * .5) + 'deg) scale(1)';
      to = 'translate(' + (x + sway) + 'px,' + (h * .14 + Math.random() * h * .2) + 'px) rotate(' + rot + 'deg) scale(.82)';
    } else if (fx[4] === 'fall') {
      const x = 20 + Math.random() * Math.max(w - 70, 1);
      from = 'translate(' + x + 'px,-50px) rotate(0deg) scale(.7)';
      mid = 'translate(' + (x + sway * .5) + 'px,' + (h * .45) + 'px) rotate(' + (rot * 1.4) + 'deg) scale(1)';
      to = 'translate(' + (x + sway) + 'px,' + (h * .72 + Math.random() * h * .18) + 'px) rotate(' + (rot * 2.2) + 'deg) scale(.82)';
    } else if (fx[4] === 'fly') {
      const y = h * (.35 + Math.random() * .45);
      from = 'translate(-60px,' + y + 'px) rotate(38deg) scale(.7)';
      mid = 'translate(' + (w * .45) + 'px,' + (y - h * .18) + 'px) rotate(38deg) scale(1)';
      to = 'translate(' + (w * .82 + Math.random() * w * .1) + 'px,' + (y - h * .34) + 'px) rotate(38deg) scale(.82)';
    } else {
      const x = w / 2, y = h / 2;
      const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * Math.min(w, h) * .38;
      const ex = x + Math.cos(a) * d, ey = y + Math.sin(a) * d * .82;
      from = 'translate(' + x + 'px,' + y + 'px) scale(.35)';
      mid = 'translate(' + (x + (ex - x) * .72) + 'px,' + (y + (ey - y) * .72 - 14) + 'px) scale(1.08) rotate(' + (rot * .6) + 'deg)';
      to = 'translate(' + ex + 'px,' + (ey - 30) + 'px) scale(.82) rotate(' + rot + 'deg)';
    }
    if (s.animate) {
      const dur = 3400 + Math.random() * 500, del = Math.random() * 250;
      s.animate([{ transform: from }, { transform: mid, offset: .55 }, { transform: to }],
        { duration: dur, delay: del, easing: 'cubic-bezier(.25,.6,.35,1)', fill: 'forwards' });
      s.animate([{ opacity: 0 }, { opacity: 1, offset: .10 }, { opacity: 1, offset: .79 }, { opacity: 0 }],
        { duration: dur, delay: del, easing: 'linear', fill: 'forwards' });
    } else {
      s.style.transform = to;
      s.style.opacity = '0';
    }
  }
  libraryEmojiEffectTimer = setTimeout(() => { wrap.remove(); libraryEmojiEffectTimer = null; }, 4200);
}
window.libraryEmojiPlayEffect = libraryEmojiPlayEffect;

function libraryEditorDrawShape(ctx, x0, y0, x1, y1) {
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = libraryEditorOpacity;
  ctx.strokeStyle = libraryPenColor; ctx.lineWidth = Math.max(2, libraryPenWidth);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const w = x1 - x0, h = y1 - y0;
  const lx = Math.min(x0, x1), ty = Math.min(y0, y1), aw = Math.abs(w), ah = Math.abs(h);
  const cx = lx + aw / 2, cy = ty + ah / 2;
  // Brackets, thumbs up, cloud, heart and crescent keep their exact
  // icon outline, scaled
  // into the dragged box; the stroke width is corrected for the scale
  // so it still matches the pen thickness on screen.
  const strokeIcon = d => {
    ctx.save(); ctx.translate(lx, ty); ctx.scale(Math.max(aw, 1) / 24, Math.max(ah, 1) / 24);
    ctx.lineWidth = Math.max(2, libraryPenWidth) / Math.max((aw + ah) / 48, 0.05);
    ctx.stroke(new Path2D(d)); ctx.restore(); ctx.beginPath();
  };
  const fillDot = (dx, dy, r) => { ctx.fillStyle = libraryPenColor; ctx.beginPath(); ctx.arc(dx, dy, r, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); };
  ctx.beginPath();
  if (libraryEditorShape === 'circle') ctx.ellipse((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(w) / 2, Math.abs(h) / 2, 0, 0, Math.PI * 2);
  else if (libraryEditorShape === 'square') { const s = Math.max(Math.abs(w), Math.abs(h)); ctx.rect(x0, y0, Math.sign(w || 1) * s, Math.sign(h || 1) * s); }
  else if (libraryEditorShape === 'triangle') { ctx.moveTo((x0 + x1) / 2, y0); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.closePath(); }
  else if (libraryEditorShape === 'diamond') { ctx.moveTo((x0 + x1) / 2, y0); ctx.lineTo(x1, (y0 + y1) / 2); ctx.lineTo((x0 + x1) / 2, y1); ctx.lineTo(x0, (y0 + y1) / 2); ctx.closePath(); }
  else if (libraryEditorShape === 'rounded') ctx.roundRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(w), Math.abs(h), 14);
  else if (libraryEditorShape === 'rect') ctx.rect(x0, y0, w, h);
  else if (libraryEditorShape === 'arrow') {
    ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
    const a = Math.atan2(y1 - y0, x1 - x0);
    ctx.moveTo(x1, y1); ctx.lineTo(x1 - 16 * Math.cos(a - 0.45), y1 - 16 * Math.sin(a - 0.45));
    ctx.moveTo(x1, y1); ctx.lineTo(x1 - 16 * Math.cos(a + 0.45), y1 - 16 * Math.sin(a + 0.45));
  } else if (libraryEditorShape === 'block') {
    const dir = w >= 0 ? 1 : -1, head = Math.min(Math.abs(w) * 0.4, 40);
    ctx.moveTo(x0, y0 + h * 0.3); ctx.lineTo(x1 - dir * head, y0 + h * 0.3); ctx.lineTo(x1 - dir * head, y0);
    ctx.lineTo(x1, (y0 + y1) / 2); ctx.lineTo(x1 - dir * head, y1); ctx.lineTo(x1 - dir * head, y0 + h * 0.7);
    ctx.lineTo(x0, y0 + h * 0.7); ctx.closePath();
  } else if (libraryEditorShape === 'star') {
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.45 : 1;
      const px = cx + Math.cos(a) * aw / 2 * r, py = cy + Math.sin(a) * ah / 2 * r;
      if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
    }
    ctx.closePath();
  } else if (libraryEditorShape === 'tick') {
    ctx.moveTo(lx + aw * 0.06, ty + ah * 0.55); ctx.lineTo(lx + aw * 0.38, ty + ah * 0.88); ctx.lineTo(lx + aw * 0.96, ty + ah * 0.12);
  } else if (libraryEditorShape === 'cross') {
    ctx.moveTo(lx + aw * 0.1, ty + ah * 0.1); ctx.lineTo(lx + aw * 0.9, ty + ah * 0.9);
    ctx.moveTo(lx + aw * 0.9, ty + ah * 0.1); ctx.lineTo(lx + aw * 0.1, ty + ah * 0.9);
  } else if (libraryEditorShape === 'line') {
    ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
  } else if (libraryEditorShape === 'arrow-right') {
    const dir = w >= 0 ? 1 : -1, head = Math.min(30, Math.max(12, ah * 0.5));
    ctx.moveTo(x0, cy); ctx.lineTo(x1, cy);
    ctx.moveTo(x1, cy); ctx.lineTo(x1 - dir * head, cy - head * 0.75);
    ctx.moveTo(x1, cy); ctx.lineTo(x1 - dir * head, cy + head * 0.75);
  } else if (libraryEditorShape === 'bracket') {
    strokeIcon('M15 4h-3a3 3 0 00-3 3v2a3 3 0 01-3 3 3 3 0 013 3v2a3 3 0 003 3h3');
  } else if (libraryEditorShape === 'bracket-right') {
    strokeIcon('M9 4h3a3 3 0 013 3v2a3 3 0 003 3 3 3 0 00-3 3v2a3 3 0 01-3 3H9');
  } else if (libraryEditorShape === 'smiley') {
    ctx.ellipse(cx, cy, aw / 2, ah / 2, 0, 0, Math.PI * 2); ctx.stroke();
    fillDot(cx - aw * 0.17, cy - ah * 0.12, Math.max(2, Math.min(aw, ah) * 0.045));
    fillDot(cx + aw * 0.17, cy - ah * 0.12, Math.max(2, Math.min(aw, ah) * 0.045));
    ctx.ellipse(cx, cy + ah * 0.04, aw * 0.27, ah * 0.24, 0, Math.PI * 0.15, Math.PI * 0.85);
  } else if (libraryEditorShape === 'thumbs') {
    strokeIcon('M7 21V10M7 10l4-7c1.6 0 2.5 1.2 2.3 2.8L12.7 9H19a2 2 0 012 2.4l-1.2 7A2 2 0 0117.8 20H7M4 10h3v11H4z');
  } else if (libraryEditorShape === 'exclaim') {
    ctx.moveTo(cx, ty + ah * 0.04); ctx.lineTo(cx, ty + ah * 0.66); ctx.stroke();
    fillDot(cx, ty + ah * 0.88, Math.max(2.5, Math.min(aw, ah) * 0.07));
  } else if (libraryEditorShape === 'question') {
    ctx.moveTo(lx + aw * 0.22, ty + ah * 0.3);
    ctx.bezierCurveTo(lx + aw * 0.22, ty + ah * 0.02, lx + aw * 0.8, ty + ah * 0.02, lx + aw * 0.8, ty + ah * 0.27);
    ctx.bezierCurveTo(lx + aw * 0.8, ty + ah * 0.48, cx, ty + ah * 0.46, cx, ty + ah * 0.64);
    ctx.stroke();
    fillDot(cx, ty + ah * 0.88, Math.max(2.5, Math.min(aw, ah) * 0.07));
  } else if (libraryEditorShape === 'cloud') {
    strokeIcon('M7 18a4 4 0 01-.6-7.95A5.5 5.5 0 0117 8.6 4.2 4.2 0 0117.5 18z');
  } else if (libraryEditorShape === 'oval') {
    ctx.ellipse(cx, cy, aw / 2, Math.min(ah / 2, aw * 0.34), 0, 0, Math.PI * 2);
  } else if (libraryEditorShape === 'heart') {
    strokeIcon('M12 20s-7-4.6-9.3-9A5.2 5.2 0 0112 6.4 5.2 5.2 0 0121.3 11C19 15.4 12 20 12 20z');
  } else if (libraryEditorShape === 'underline') {
    // Drag across a word or line; the mark is the line underneath it,
    // along the bottom of the dragged box.
    ctx.moveTo(lx, ty + ah); ctx.lineTo(lx + aw, ty + ah);
  } else if (libraryEditorShape === 'crescent') {
    strokeIcon('M20 14.5A8.5 8.5 0 1110.5 4a7 7 0 009.5 10.5z');
  } else if (libraryEditorShape === 'pentagon' || libraryEditorShape === 'hexagon') {
    const n = libraryEditorShape === 'pentagon' ? 5 : 6;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + i * Math.PI * 2 / n;
      const px = cx + Math.cos(a) * aw / 2, py = cy + Math.sin(a) * ah / 2;
      if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
    }
    ctx.closePath();
  } else if (libraryEditorShape === 'double-arrow') {
    const head = Math.min(30, Math.max(12, ah * 0.5));
    ctx.moveTo(lx, cy); ctx.lineTo(lx + aw, cy);
    ctx.moveTo(lx, cy); ctx.lineTo(lx + head, cy - head * 0.75);
    ctx.moveTo(lx, cy); ctx.lineTo(lx + head, cy + head * 0.75);
    ctx.moveTo(lx + aw, cy); ctx.lineTo(lx + aw - head, cy - head * 0.75);
    ctx.moveTo(lx + aw, cy); ctx.lineTo(lx + aw - head, cy + head * 0.75);
  } else if (libraryEditorShape === 'curved-arrow') {
    ctx.moveTo(lx + aw * 0.08, ty + ah * 0.92);
    ctx.quadraticCurveTo(lx + aw * 0.1, ty + ah * 0.15, lx + aw * 0.78, ty + ah * 0.2);
    const head = Math.min(34, Math.max(14, Math.min(aw, ah) * 0.32));
    ctx.moveTo(lx + aw * 0.78, ty + ah * 0.2); ctx.lineTo(lx + aw * 0.78 - head * 0.9, ty + ah * 0.2 - head * 0.55);
    ctx.moveTo(lx + aw * 0.78, ty + ah * 0.2); ctx.lineTo(lx + aw * 0.78 - head * 0.25, ty + ah * 0.2 + head * 0.85);
  } else if (libraryEditorShape === 'double-curved') {
    // Double curved follows the drag itself : the
    // start point carries one arrowhead and the end point the other,
    // whichever way he drags - from below, from the top, or from the
    // sides. The arc bows to the left of the drag direction, and
    // both arrowheads follow the arc tangent at their tip, pointing
    // outward to the start and end points.
    const dx = x1 - x0, dy = y1 - y0;
    const len = Math.max(Math.hypot(dx, dy), 1);
    const nx = dy / len, ny = -dx / len;
    const bow = len * 0.6;
    const controlX = (x0 + x1) / 2 + nx * bow;
    const controlY = (y0 + y1) / 2 + ny * bow;
    const head = Math.min(34, Math.max(9, len * 0.24));
    const arrowHead = (tx, ty) => {
      const angle = Math.atan2(ty - controlY, tx - controlX);
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx - head * Math.cos(angle - 0.5), ty - head * Math.sin(angle - 0.5));
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx - head * Math.cos(angle + 0.5), ty - head * Math.sin(angle + 0.5));
    };
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(controlX, controlY, x1, y1);
    arrowHead(x0, y0);
    arrowHead(x1, y1);
  } else if (libraryEditorShape === 'curved-left' || libraryEditorShape === 'top-left'
      || libraryEditorShape === 'top-right') {
    // New arrows : geometry comes from the dragged
    // box, like the existing curved arrow, so the named direction
    // holds whichever way the drag goes and at any size. Arrowheads
    // follow the curve tangent at the tip.
    const head = Math.min(34, Math.max(11, Math.min(aw, ah) * 0.34), Math.max(11, aw * 0.42));
    const arrowHead = (tx, ty, angle) => {
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx - head * Math.cos(angle - 0.5), ty - head * Math.sin(angle - 0.5));
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx - head * Math.cos(angle + 0.5), ty - head * Math.sin(angle + 0.5));
    };
    if (libraryEditorShape === 'curved-left') {
      // Mirror of Curved arrow: starts bottom right, head points left.
      const ex = lx + aw * 0.22, ey = ty + ah * 0.2;
      ctx.moveTo(lx + aw * 0.92, ty + ah * 0.92);
      ctx.quadraticCurveTo(lx + aw * 0.9, ty + ah * 0.15, ex, ey);
      arrowHead(ex, ey, Math.atan2(ey - (ty + ah * 0.15), ex - (lx + aw * 0.9)));
    } else {
      // Top to left / Top to right: starts along the top side, curves
      // down to the left or right, head pointing down at the end.
      const dir = libraryEditorShape === 'top-right' ? 1 : -1;
      const sx = cx - dir * aw * 0.32, ex = cx + dir * aw * 0.32, ey = ty + ah * 0.82;
      ctx.moveTo(sx, ty + ah * 0.08);
      ctx.bezierCurveTo(cx - dir * aw * 0.05, ty + ah * 0.08, ex, ty + ah * 0.35, ex, ey);
      arrowHead(ex, ey, Math.PI / 2);
    }
  } else if (libraryEditorShape === 'speech') {
    strokeIcon('M4 5h16a1 1 0 011 1v9a1 1 0 01-1 1h-8l-5 4v-4H4a1 1 0 01-1-1V6a1 1 0 011-1z');
  } else if (libraryEditorShape === 'circle-tick') {
    ctx.ellipse(cx, cy, aw / 2, ah / 2, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.moveTo(lx + aw * 0.3, cy + ah * 0.02); ctx.lineTo(lx + aw * 0.45, cy + ah * 0.18); ctx.lineTo(lx + aw * 0.72, cy - ah * 0.2);
  } else if (libraryEditorShape === 'circle-cross') {
    ctx.ellipse(cx, cy, aw / 2, ah / 2, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.moveTo(lx + aw * 0.34, ty + ah * 0.34); ctx.lineTo(lx + aw * 0.66, ty + ah * 0.66);
    ctx.moveTo(lx + aw * 0.66, ty + ah * 0.34); ctx.lineTo(lx + aw * 0.34, ty + ah * 0.66);
  } else if (libraryEditorShape === 'flag') {
    ctx.moveTo(lx + aw * 0.18, ty + ah * 0.95); ctx.lineTo(lx + aw * 0.18, ty + ah * 0.05);
    ctx.lineTo(lx + aw * 0.9, ty + ah * 0.05); ctx.lineTo(lx + aw * 0.72, ty + ah * 0.28);
    ctx.lineTo(lx + aw * 0.9, ty + ah * 0.5); ctx.lineTo(lx + aw * 0.18, ty + ah * 0.5);
  } else if (libraryEditorShape === 'book') {
    strokeIcon('M12 6c-2-1.6-4.5-2-8-2v14c3.5 0 6 .4 8 2 2-1.6 4.5-2 8-2V4c-3.5 0-6 .4-8 2zM12 6v14');
  } else if (libraryEditorShape === 'sun') {
    ctx.ellipse(cx, cy, aw * 0.2, ah * 0.2, 0, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      ctx.moveTo(cx + Math.cos(a) * aw * 0.3, cy + Math.sin(a) * ah * 0.3);
      ctx.lineTo(cx + Math.cos(a) * aw * 0.48, cy + Math.sin(a) * ah * 0.48);
    }
  } else if (libraryEditorShape === 'wave') {
    ctx.moveTo(lx, cy);
    ctx.bezierCurveTo(lx + aw * 0.18, ty, lx + aw * 0.32, ty, cx, cy);
    ctx.bezierCurveTo(lx + aw * 0.68, ty + ah, lx + aw * 0.82, ty + ah, lx + aw, cy);
  } else if (libraryEditorShape === 'dashed-circle') {
    ctx.setLineDash([Math.max(5, aw * 0.09), Math.max(4, aw * 0.07)]);
    ctx.ellipse(cx, cy, aw / 2, ah / 2, 0, 0, Math.PI * 2);
  }
  ctx.stroke();
  ctx.setLineDash([]);
}

let libraryEditorTextState = null, libraryEditorTextVvHandler = null;
function libraryEditorFocusText() {
  const wrap = document.getElementById('ann-editor-textbox'); if (!wrap) return;
  const ta = wrap.querySelector('textarea'); if (!ta) return;
  ta.focus({ preventScroll: true });
  try { const n = ta.value.length; ta.setSelectionRange(n, n); } catch (e) {}
}
// Zoom-style text : click the page, type straight
// away, click elsewhere and the text stays. On his PC the click opened
// the box but typing went nowhere, so focus is defended: the opening
// pointerdown is prevented, focus is re-asserted after the click, and
// any key pressed while the box is open is routed into it.
document.addEventListener('keydown', e => {
  if (!libraryEditorTextState) return;
  const wrap = document.getElementById('ann-editor-textbox'); if (!wrap) return;
  const ta = wrap.querySelector('textarea'); if (!ta) return;
  if (e.key === 'Escape') { e.preventDefault(); libraryEditorCloseText(); return; }
  if (document.activeElement === ta) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Enter') {
    e.preventDefault();
    libraryEditorFocusText();
    const ins = e.key === 'Enter' ? '\n' : (e.key === 'Backspace' ? '' : e.key);
    if (e.key === 'Backspace') {
      const a = ta.selectionStart, b = ta.selectionEnd;
      if (a === b && a > 0) ta.setRangeText('', a - 1, b, 'end');
      else ta.setRangeText('', a, b, 'end');
    } else {
      ta.setRangeText(ins, ta.selectionStart, ta.selectionEnd, 'end');
    }
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
}, true);
function libraryEditorCloseText() {
  const el = document.getElementById('ann-editor-textbox'); if (el) el.remove();
  libraryEditorTextState = null;
  if (libraryEditorTextVvHandler && window.visualViewport) { window.visualViewport.removeEventListener('resize', libraryEditorTextVvHandler); window.visualViewport.removeEventListener('scroll', libraryEditorTextVvHandler); }
  libraryEditorTextVvHandler = null;
}
// The colour bar is wider than the text box, so on a phone it ran
// off the right edge and Delete could not be tapped at all: the text
// could never be placed . Keep the whole bar inside
// the visible screen by shifting only the bar, never the text box.
function libraryEditorPlaceTextBar() {
  const wrap = document.getElementById('ann-editor-textbox'); if (!wrap || !libraryEditorTextState) return;
  const bar = wrap.firstElementChild; if (!bar) return;
  const v = libraryVisualRect();
  bar.style.left = '0px';
  let r = bar.getBoundingClientRect();
  if (r.right > v.x + v.w - 8) bar.style.left = (-(r.right - (v.x + v.w - 8))) + 'px';
  r = bar.getBoundingClientRect();
  if (r.left < v.x + 8) bar.style.left = ((parseFloat(bar.style.left) || 0) + (v.x + 8 - r.left)) + 'px';
  // Bar above the box, unless that leaves the top of the screen.
  r = bar.getBoundingClientRect();
  if (r.top < v.y + 4) { bar.style.bottom = 'auto'; bar.style.top = 'calc(100% + 6px)'; }
  else { bar.style.top = 'auto'; bar.style.bottom = 'calc(100% + 6px)'; }
}
// When the phone keyboard opens it covers the lower screen; lift the
// box (and its colour bar) above it instead of hiding them.
function libraryEditorKeepTextVisible() {
  const wrap = document.getElementById('ann-editor-textbox'); const st = libraryEditorTextState;
  if (!wrap || !st) return;
  const v = libraryVisualRect();
  const maxY = v.y + v.h - 110;
  if (st.y > maxY) { st.y = Math.max(v.y + 48, maxY); wrap.style.top = st.y + 'px'; }
  libraryEditorPlaceTextBar();
}
function libraryEditorOpenText(x, y) {
  libraryEditorCommitText();
  const st = { x: Math.max(8, Math.min(x, innerWidth - 210)), y: Math.max(48, Math.min(y, innerHeight - 90)), color: libraryPenColor, size: 20, w: 190, h: 42 };
  libraryEditorTextState = st;
  const wrap = document.createElement('div'); wrap.id = 'ann-editor-textbox';
  wrap.style.cssText = 'position:fixed;z-index:1000;left:' + st.x + 'px;top:' + st.y + 'px';
  const bar = document.createElement('div');
  bar.style.cssText = 'position:absolute;left:0;bottom:calc(100% + 6px);display:flex;gap:6px;align-items:center;background:#fff;border:1px solid #ddd;border-radius:10px;padding:6px 8px;box-shadow:0 4px 14px rgba(0,0,0,.15);white-space:nowrap';
  ['#D32F2F','#0E4D45','#2563EB','#111111'].forEach(col => {
    const d = document.createElement('button'); d.type = 'button'; d.title = col;
    d.style.cssText = 'width:20px;height:20px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #ccc;background:' + col + ';cursor:pointer;padding:0';
    d.addEventListener('pointerdown', e => e.preventDefault()); d.onclick = () => { st.color = col; libraryPenColor = col; ta.style.color = col; libraryEditorFocusText(); };
    bar.appendChild(d);
  });
  const mk = (label, fn, bg, fg) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.style.cssText = 'border:0;border-radius:7px;padding:5px 9px;font-size:12px;font-weight:700;cursor:pointer;background:' + bg + ';color:' + fg; b.addEventListener('pointerdown', e => e.preventDefault()); b.onclick = fn; bar.appendChild(b); return b; };
  mk('A−', () => { st.size = Math.max(12, st.size - 2); ta.style.fontSize = st.size + 'px'; libraryEditorFocusText(); }, '#F3F4F6', '#111');
  mk('A+', () => { st.size = Math.min(44, st.size + 2); ta.style.fontSize = st.size + 'px'; libraryEditorFocusText(); }, '#F3F4F6', '#111');
  mk('Delete', () => libraryEditorCloseText(), '#fee2e2', '#b91c1c');
  // No Done button : clicking outside the box, or
  // starting another text box, places the text on the page.
  const box = document.createElement('div');
  box.style.cssText = 'position:relative;width:190px;min-height:42px;box-sizing:border-box;background:rgba(255,255,255,.96);border:1.5px dashed #2563EB;border-radius:6px;padding:7px 9px';
  const handle = document.createElement('div'); handle.textContent = '⠿'; handle.title = 'Drag';
  handle.style.cssText = 'position:absolute;left:-9px;top:-9px;width:18px;height:18px;border-radius:50%;background:#2563EB;color:#fff;font-size:11px;display:flex;align-items:center;justify-content:center;cursor:move;touch-action:none;user-select:none';
  const ta = document.createElement('textarea'); ta.rows = 1; ta.placeholder = 'Type here'; ta.setAttribute('aria-label', 'Type here');
  ta.style.cssText = 'width:100%;border:0;outline:0;resize:none;background:transparent;font:bold ' + st.size + 'px Georgia,serif;color:' + st.color + ';padding:0;margin:0;overflow:hidden';
  ta.addEventListener('input', () => { ta.style.height = 'auto'; ta.style.height = Math.max(ta.scrollHeight, st.h - 14) + 'px'; });
  wrap.addEventListener('pointerdown', e => { if (e.target === box || e.target === ta) libraryEditorFocusText(); });
  ta.addEventListener('blur', e => {
    if (e.relatedTarget && wrap.contains(e.relatedTarget)) return;
    setTimeout(() => { if (libraryEditorTextState === st && document.activeElement !== ta) libraryEditorCommitText(); }, 120);
  });
  handle.addEventListener('pointerdown', e => {
    e.preventDefault(); const sx = e.clientX - st.x, sy = e.clientY - st.y;
    const mv = ev => { st.x = Math.max(0, Math.min(ev.clientX - sx, innerWidth - st.w - 8)); st.y = Math.max(44, Math.min(ev.clientY - sy, innerHeight - st.h - 8)); wrap.style.left = st.x + 'px'; wrap.style.top = st.y + 'px'; libraryEditorPlaceTextBar(); };
    const up = () => { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); libraryEditorFocusText(); };
    document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);
  });
  const grip = document.createElement('div'); grip.title = 'Drag to resize'; grip.setAttribute('aria-label', 'Resize text box');
  grip.style.cssText = 'position:absolute;right:-10px;bottom:-10px;width:22px;height:22px;border-radius:50%;background:#2563EB;color:#fff;display:flex;align-items:center;justify-content:center;cursor:nwse-resize;touch-action:none;user-select:none;box-shadow:0 2px 8px rgba(0,0,0,.25)';
  grip.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 15L4 20M4 15v5h5M15 9l5-5M20 9V4h-5"/></svg>';
  grip.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation();
    const sx = e.clientX, sy = e.clientY, sw = box.getBoundingClientRect().width, sh = box.getBoundingClientRect().height, ss = st.size;
    const mv = ev => {
      st.w = Math.max(110, Math.min(sw + ev.clientX - sx, innerWidth - st.x - 8));
      st.h = Math.max(42, Math.min(sh + ev.clientY - sy, innerHeight - st.y - 8));
      box.style.width = st.w + 'px'; box.style.minHeight = st.h + 'px';
      // Height drag also scales the writing; width drag re-wraps it.
      st.size = Math.max(12, Math.min(60, Math.round(ss * st.h / sh)));
      ta.style.fontSize = st.size + 'px';
      ta.style.height = 'auto'; ta.style.height = Math.max(ta.scrollHeight, st.h - 14) + 'px';
      libraryEditorPlaceTextBar();
    };
    const up = () => { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up); libraryEditorFocusText(); };
    document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
  });
  box.appendChild(handle); box.appendChild(ta); box.appendChild(grip);
  wrap.appendChild(bar); wrap.appendChild(box);
  document.body.appendChild(wrap);
  libraryEditorPlaceTextBar();
  if (window.visualViewport) {
    libraryEditorTextVvHandler = () => libraryEditorKeepTextVisible();
    window.visualViewport.addEventListener('resize', libraryEditorTextVvHandler);
    window.visualViewport.addEventListener('scroll', libraryEditorTextVvHandler);
  }
  libraryEditorFocusText();
  requestAnimationFrame(libraryEditorFocusText);
  [0, 50, 150].forEach(ms => setTimeout(() => { if (ta.isConnected && libraryEditorTextState === st) libraryEditorFocusText(); }, ms));
}
function libraryEditorCommitText() {
  const st = libraryEditorTextState; const wrap = document.getElementById('ann-editor-textbox');
  if (!st || !wrap) return;
  const ta = wrap.querySelector('textarea'); const t = (ta.value || '').trim();
  if (!t) { libraryEditorCloseText(); return; }
  const c = document.getElementById('ann-pen-canvas'); if (!c) { libraryEditorCloseText(); return; }
  const ctx = c.getContext('2d');
  libraryEditorSnapshot();
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = libraryEditorOpacity;
  ctx.fillStyle = st.color; ctx.font = 'bold ' + st.size + 'px Georgia, serif'; ctx.textBaseline = 'top';
  const boxW = (wrap.lastElementChild ? wrap.lastElementChild.getBoundingClientRect().width : 190) - 18;
  let row = 0;
  t.split('\n').forEach(part => {
    let line = '';
    part.split(/\s+/).filter(Boolean).forEach(word => {
      const test = line ? line + ' ' + word : word;
      if (line && ctx.measureText(test).width > boxW) { ctx.fillText(line, st.x + 9, st.y + 7 + row++ * (st.size + 4)); line = word; }
      else line = test;
    });
    ctx.fillText(line, st.x + 9, st.y + 7 + row++ * (st.size + 4));
  });
  libraryEditorCloseText();
  libraryEditorSave();
}
function libraryTogglePen() {
  libraryPenOn = !libraryPenOn;
  if (!libraryPenOn) { libraryPenDrawing = false; libraryLaserClear(); libraryMagnifierHide(); libraryEditorCommitText(); libraryEmojiCommit(); const fxEl = document.getElementById('ann-editor-effect'); if (fxEl) fxEl.remove(); }
  libraryEditorPanel = null;
  if (libraryPenOn && libraryEditorTool === 'magnifier') libraryMagnifierCloneKey = null;
  let c = document.getElementById('ann-pen-canvas');
  let bar = libraryEditorBarEl || document.getElementById('ann-pen-bar');
  if (libraryPenOn && !c) {
    c = document.createElement('canvas');
    c.id = 'ann-pen-canvas';
    c.style.cssText = 'position:fixed;inset:0;z-index:200;touch-action:none';
    libraryEditorApplyCursor(c);
    c.width = innerWidth; c.height = innerHeight;
    libraryEditorCanvasEl = c;
    document.body.appendChild(c);
    const ctx = c.getContext('2d'); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    let last = null, start = null, hlPoints = null, hlBefore = null;
    let shapeBefore = null, shapePoint = null, activePointerId = null;
    // Shape preview redraws from an offscreen copy of the canvas taken
    // at pointerdown, synchronously on every move. The old preview
    // reloaded a full-screen data URL image on each move: decoding
    // lagged behind the mouse, loads finished out of order, and a
    // load landing after pointerup cleared the canvas and threw on
    // the nulled start point, so the shape vanished .
    const drawShapePreview = () => {
      if (!start || !shapeBefore || !shapePoint) return;
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.drawImage(shapeBefore, 0, 0);
      libraryEditorDrawShape(ctx, start[0], start[1], shapePoint[0], shapePoint[1]);
    };
    c.addEventListener('pointerdown', e => {
      if (!libraryPenOn) { libraryPenDrawing = false; last = null; start = null; return; }
      if (libraryEditorOverChrome(e.clientX, e.clientY)) { libraryPenDrawing = false; last = null; start = null; return; }
      try { c.releasePointerCapture(e.pointerId); } catch (err) {}
      if (libraryEditorPanel && libraryEditorTool !== 'magnifier') { libraryEditorPanel = null; libraryEditorRender(); }
      if (libraryEditorTool === 'pointer' || libraryEditorTool === 'spotlight') return;
      if (libraryEditorTool === 'text') {
        e.preventDefault();
        libraryEditorOpenText(e.clientX, e.clientY);
        const sx = e.clientX, sy = e.clientY;
        const mv = ev => {
          const wrap = document.getElementById('ann-editor-textbox'); if (!wrap) return;
          const box = wrap.lastElementChild;
          const w = Math.max(190, Math.min(innerWidth - 24, ev.clientX - sx + 190));
          if (Math.abs(ev.clientX - sx) > 8) { box.style.width = w + 'px'; if (libraryEditorTextState) libraryEditorTextState.w = w; }
        };
        const up = () => { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); libraryEditorFocusText(); };
        document.addEventListener('pointermove', mv);
        document.addEventListener('pointerup', up);
        return;
      }
      if (libraryEditorTool === 'emoji') {
        e.preventDefault();
        libraryEmojiPlace(e.clientX, e.clientY);
        return;
      }
      if (libraryEditorTool === 'laser') {
        e.preventDefault();
        libraryLaserDrawing = { color: libraryLaserColor, born: Date.now(), pts: [[e.clientX, e.clientY]] };
        libraryLaserStrokes.push(libraryLaserDrawing);
        libraryLaserKick();
        return;
      }
      if (libraryEditorTool === 'magnifier') {
        e.preventDefault();
        libraryMagnifierSetPoint(e.clientX, e.clientY, e.pointerType !== 'mouse');
        return;
      }
      libraryEditorSnapshot();
      libraryPenDrawing = true; last = [e.clientX, e.clientY]; start = [e.clientX, e.clientY];
      activePointerId = e.pointerId;
      // Capture so moves and the release keep reaching the canvas
      // even over the toolbar or outside the window edge; without
      // it a fast drag could lose its final point.
      try { c.setPointerCapture(e.pointerId); } catch (err) {}
      if (libraryEditorTool === 'shape') {
        shapeBefore = document.createElement('canvas'); shapeBefore.width = c.width; shapeBefore.height = c.height;
        shapeBefore.getContext('2d').drawImage(c, 0, 0);
        shapePoint = [e.clientX, e.clientY];
      } else if (libraryEditorTool === 'highlighter') {
        hlPoints = [[e.clientX, e.clientY]];
        hlBefore = document.createElement('canvas'); hlBefore.width = c.width; hlBefore.height = c.height;
        hlBefore.getContext('2d').drawImage(c, 0, 0);
      } else if (libraryEditorTool === 'pen') {
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = libraryEditorOpacity;
        ctx.fillStyle = libraryPenColor; ctx.beginPath(); ctx.arc(e.clientX, e.clientY, libraryPenWidth / 2, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
    });
    document.addEventListener('pointermove', e => { if (libraryPenDrawing && e.target !== c && e.pointerId === activePointerId) last = null; });
    c.addEventListener('pointermove', e => {
      if (libraryLaserDrawing) {
        if (!libraryPenOn) return;
        if (libraryEditorOverChrome(e.clientX, e.clientY)) {
          if (libraryLaserDrawing.pts[libraryLaserDrawing.pts.length - 1]) libraryLaserDrawing.pts.push(null);
          return;
        }
        libraryLaserDrawing.pts.push([e.clientX, e.clientY]);
        libraryLaserKick();
        return;
      }
      if (!libraryPenOn || !libraryPenDrawing) return;
      if (activePointerId !== null && e.pointerId !== activePointerId) return;
      if (libraryEditorOverChrome(e.clientX, e.clientY)) { last = null; return; }
      if (libraryEditorTool === 'shape') {
        // Latest coalesced point, drawn now: the preview tracks the
        // mouse/finger with no decode lag and no out-of-order loads.
        const pts = e.getCoalescedEvents ? e.getCoalescedEvents() : null;
        const pt = pts && pts.length ? pts[pts.length - 1] : e;
        shapePoint = [pt.clientX, pt.clientY];
        last = shapePoint;
        drawShapePreview();
        return;
      }
      if (!last) { last = [e.clientX, e.clientY]; return; }
      if (libraryEditorTool === 'highlighter') {
        if (!hlPoints) hlPoints = [start];
        hlPoints.push([e.clientX, e.clientY]);
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
        ctx.clearRect(0, 0, c.width, c.height);
        if (hlBefore) ctx.drawImage(hlBefore, 0, 0);
        ctx.globalAlpha = libraryHighlightOpacity; ctx.strokeStyle = libraryHighlightColor;
        ctx.lineWidth = libraryHighlightWidth(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(hlPoints[0][0], hlPoints[0][1]);
        hlPoints.forEach(pt => ctx.lineTo(pt[0], pt[1]));
        ctx.stroke(); ctx.globalAlpha = 1;
        last = [e.clientX, e.clientY];
        return;
      }
      ctx.globalCompositeOperation = libraryEditorTool === 'eraser' ? 'destination-out' : 'source-over';
      ctx.globalAlpha = libraryEditorTool === 'pen' ? libraryEditorOpacity : (libraryEditorTool === 'highlighter' ? libraryHighlightOpacity : 1);
      ctx.strokeStyle = libraryEditorTool === 'highlighter' ? libraryHighlightColor : libraryPenColor;
      ctx.lineWidth = libraryEditorTool === 'eraser' ? 26 : (libraryEditorTool === 'highlighter' ? libraryHighlightWidth() : libraryPenWidth);
      ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(e.clientX, e.clientY); ctx.stroke();
      last = [e.clientX, e.clientY];
    });
    // End the stroke on document, not only on the canvas: a stroke
    // released over the right side bar never reaches the canvas, so
    // it stayed "drawing" and unsaved .
    ['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, e => {
      if (libraryLaserDrawing) { libraryLaserDrawing.born = Date.now(); libraryLaserDrawing = null; libraryLaserKick(); }
      if (!libraryPenDrawing) return;
      if (activePointerId !== null && e.pointerId !== activePointerId) return;
      // Finish the shape at the exact release point before saving,
      // so a fast hold-drag-release never saves a stale preview.
      // Released over the toolbar, the last on-page point stands.
      if (libraryEditorTool === 'shape') {
        if (ev === 'pointerup' && !libraryEditorOverChrome(e.clientX, e.clientY)) shapePoint = [e.clientX, e.clientY];
        drawShapePreview();
      }
      libraryEditorSave();
      libraryPenDrawing = false; last = null; start = null; hlPoints = null; hlBefore = null;
      shapeBefore = null; shapePoint = null; activePointerId = null;
    }));
    c.addEventListener('wheel', e => { const a = document.getElementById('ann-page-area'); if (a) { a.scrollTop += e.deltaY; a.scrollLeft += e.deltaX; } else { window.scrollBy(e.deltaX, e.deltaY); } }, { passive: true });
    document.addEventListener('pointerdown', e => {
      if (!libraryPenOn || !libraryEditorPanel || libraryEditorTool === 'magnifier') return;
      if (e.target.closest && e.target.closest('#ann-pen-bar, #ann-editor-pen-flyout, #ann-editor-shape-flyout, #ann-editor-emoji-flyout, #ann-editor-laser-flyout, #ann-editor-magnifier-flyout, #ann-editor-emoji-placed, button[title="Pen"]')) return;
      libraryEditorPanel = null;
      libraryEditorRender();
    }, true);
    const spot = document.createElement('div');
    spot.id = 'ann-editor-spotlight';
    spot.style.cssText = 'position:fixed;inset:0;z-index:199;pointer-events:none;display:none;background:radial-gradient(circle 110px at 50% 50%, transparent 0 100px, rgba(0,0,0,.55) 115px)';
    libraryEditorSpotEl = spot;
    document.body.appendChild(spot);
    document.addEventListener('pointermove', e => {
      if (!libraryPenOn || libraryEditorTool !== 'spotlight') return;
      spot.style.background = 'radial-gradient(circle 110px at ' + e.clientX + 'px ' + e.clientY + 'px, transparent 0 100px, rgba(0,0,0,.55) 115px)';
    });
    bar = document.createElement('div');
    bar.id = 'ann-pen-bar';
    libraryEditorBarEl = bar;
    bar.style.cssText = 'position:fixed;left:calc(10px/var(--bz,1));top:50%;transform:translateY(-50%);z-index:203;max-height:calc(100dvh - 24px/var(--bz,1));overflow-y:auto;background:rgba(255,255,255,.97);border:1px solid #E8E6DF;border-radius:calc(12px/var(--bz,1));box-shadow:0 6px 20px rgba(14,77,69,.14);display:flex;flex-direction:column;align-items:center;gap:calc(1px/var(--bz,1));padding:calc(4px/var(--bz,1)) calc(3px/var(--bz,1));touch-action:none';
    document.body.appendChild(bar);
    const penFly = document.createElement('div');
    penFly.id = 'ann-editor-pen-flyout';
    penFly.style.cssText = 'position:fixed;left:calc(54px/var(--bz,1));top:12%;z-index:203;background:#fff;border:1px solid #DDD;border-radius:calc(12px/var(--bz,1));padding:calc(12px/var(--bz,1));box-shadow:0 6px 24px rgba(0,0,0,.18);max-width:calc(100vw - 76px/var(--bz,1))';
    document.body.appendChild(penFly);
    const shapeFly = document.createElement('div');
    shapeFly.id = 'ann-editor-shape-flyout';
    shapeFly.style.cssText = 'position:fixed;left:calc(54px/var(--bz,1));top:24%;z-index:203;background:#fff;border:1px solid #DDD;border-radius:calc(12px/var(--bz,1));padding:calc(10px/var(--bz,1));box-shadow:0 6px 24px rgba(0,0,0,.18);display:none;width:calc(232px/var(--bz,1));max-width:calc(100vw - 60px/var(--bz,1));max-height:calc(100dvh - 24px/var(--bz,1));overflow-y:auto;box-sizing:border-box';
    document.body.appendChild(shapeFly);
    const laserC = document.createElement('canvas');
    laserC.id = 'ann-laser-canvas';
    laserC.style.cssText = 'position:fixed;inset:0;z-index:201;pointer-events:none';
    laserC.width = innerWidth; laserC.height = innerHeight;
    libraryEditorLaserEl = laserC;
    document.body.appendChild(laserC);
    const laserFly = document.createElement('div');
    laserFly.id = 'ann-editor-laser-flyout';
    laserFly.style.cssText = 'position:fixed;left:calc(56px/var(--bz,1));top:42%;z-index:203;background:#fff;border:1px solid #E3E1DA;border-radius:calc(20px/var(--bz,1));padding:calc(16px/var(--bz,1));box-shadow:0 8px 28px rgba(0,0,0,.16);display:none;box-sizing:border-box';
    document.body.appendChild(laserFly);
    const emojiFly = document.createElement('div');
    emojiFly.id = 'ann-editor-emoji-flyout';
    emojiFly.style.cssText = 'position:fixed;left:calc(54px/var(--bz,1));top:10%;z-index:203;background:#fff;border:1px solid #DDD;border-radius:calc(12px/var(--bz,1));padding:calc(12px/var(--bz,1)) calc(10px/var(--bz,1)) calc(10px/var(--bz,1));box-shadow:0 6px 24px rgba(0,0,0,.18);display:none;width:calc(264px/var(--bz,1));max-width:calc(100vw - 60px/var(--bz,1));max-height:calc(100dvh - 24px/var(--bz,1));overflow-y:auto;box-sizing:border-box;color:#173F39';
    document.body.appendChild(emojiFly);
  }
  if (libraryPenOn) libraryEditorLoad();
  else libraryEditorSave();
  if (c) { c.style.display = ''; c.style.pointerEvents = libraryPenOn ? (libraryEditorTool === 'pointer' ? 'none' : '') : 'none'; libraryEditorApplyCursor(c); }
  if (bar) bar.style.display = libraryPenOn ? 'flex' : 'none';
  libraryEditorRender();
}
window.libraryTogglePen = libraryTogglePen;
function libraryPenSet(v, keepOpen) { libraryPenColor = v; libraryEditorApplyCursor(document.getElementById('ann-pen-canvas')); if (!keepOpen) { libraryEditorPanel = null; libraryEditorRender(); } }
window.libraryPenSet = libraryPenSet;
function libraryHighlightSet(v, keepOpen) {
  libraryHighlightColor = v;
  libraryEditorApplyCursor(document.getElementById('ann-pen-canvas'));
  // The panel stays open so opacity and weight can be set in the same
  // opening; the first stroke on the page closes it and draws. While
  // the colour wheel is open there is no re-render, which would close
  // the native picker, so only the preview band is updated.
  if (keepOpen) { const b = document.getElementById('library-highlight-band'); if (b) b.style.background = v; }
  else libraryEditorRender();
}
window.libraryHighlightSet = libraryHighlightSet;
function libraryHighlightSetOpacity(v) { libraryHighlightOpacity = Math.max(0.1, Math.min(1, Number(v) / 100)); const el = document.getElementById('library-highlight-opacity-val'); if (el) el.textContent = Math.round(libraryHighlightOpacity * 100) + '%'; const b = document.getElementById('library-highlight-band'); if (b) b.style.opacity = libraryHighlightOpacity; }
window.libraryHighlightSetOpacity = libraryHighlightSetOpacity;
function libraryHighlightSetWeight(v) { libraryHighlightWeight = Math.max(8, Math.min(48, Number(v) || 30)); const el = document.getElementById('library-highlight-weight-val'); if (el) el.textContent = libraryHighlightWeight + ' pt'; const b = document.getElementById('library-highlight-band'); if (b) b.style.height = 'calc(' + libraryHighlightWeight + 'px/var(--bz,1))'; }
window.libraryHighlightSetWeight = libraryHighlightSetWeight;
// Highlighter width is one full printed line at the default 30 pt
// , taken from the page on screen so it follows
// zoom; the weight slider makes it thinner or thicker than that line.
// The colour is translucent so the text underneath stays readable.
function libraryHighlightWidth() {
  const page = null;
  const w = page ? page.getBoundingClientRect().width : Math.min(innerWidth, 820);
  const fullLine = Math.max(30, Math.min(64, w * 0.1));
  return fullLine * libraryHighlightWeight / 30;
}
function libraryEditorClosePanel() { libraryEditorPanel = null; libraryEditorRender(); }
function libraryEditorSetOpacity(v) { libraryEditorOpacity = Math.max(0.1, Math.min(1, Number(v) / 100)); const el = document.getElementById('ann-editor-opacity-val'); if (el) el.textContent = Math.round(libraryEditorOpacity * 100) + '%'; }
window.libraryEditorSetOpacity = libraryEditorSetOpacity;
window.libraryEditorClosePanel = libraryEditorClosePanel;
function libraryPenSize(d) { libraryPenWidth = Math.max(1, Math.min(16, libraryPenWidth + d)); }
window.libraryPenSize = libraryPenSize;
function libraryPenClear() { libraryLaserClear(); libraryMagnifierCloneKey = null; if (libraryMagnifierActive()) libraryMagnifierScheduleRefresh(); libraryEmojiDiscard(); libraryEditorSnapshot(); const c = document.getElementById('ann-pen-canvas'); if (c) c.getContext('2d').clearRect(0, 0, c.width, c.height); try { localStorage.removeItem(libraryEditorCurrentKey || libraryEditorKey()); } catch (e) {} }
window.libraryPenClear = libraryPenClear;
function libraryPenButton() {
  return '<button type="button" id="ann-pen-fab" onclick="libraryPenFabClick()" onpointerdown="libraryPenFabDown(event)" title="Pen" aria-label="Pen" style="position:fixed;' + libraryPenFabStyle() + ';width:48px;height:48px;border:none;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;background:#0E4D45;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.25);z-index:202;touch-action:none">' + libraryFluentIcon('pen', 24) + '</button>';
}
// Right side panel for every library view except the reader reader

// ---- Public API -------------------------------------------------------
function __annEnsureFab() {
  if (document.getElementById('ann-pen-fab')) return;
  var wrap = document.createElement('div');
  wrap.innerHTML = libraryPenButton();
  ( __annConfig.container || document.body ).appendChild(wrap.firstChild);
  libraryPenFabSync();
}
window.LMSAnnotations = {
  init: function (opts) {
    opts = opts || {};
    if (opts.getPageKey) __annConfig.getPageKey = opts.getPageKey;
    if (opts.emojiDataUrl) __annConfig.emojiDataUrl = opts.emojiDataUrl;
    if (opts.storagePrefix) __annConfig.storagePrefix = opts.storagePrefix;
    if (opts.container) __annConfig.container = typeof opts.container === 'string' ? document.querySelector(opts.container) : opts.container;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', __annEnsureFab);
    else __annEnsureFab();
  },
  toggle: function () { libraryTogglePen(); },
  open: function () { if (!libraryPenOn) libraryTogglePen(); },
  close: function () { if (libraryPenOn) libraryTogglePen(); },
  isOpen: function () { return !!libraryPenOn; },
  beforePageChange: function () { libraryEditorBeforePage(); },
  afterPageChange: function () { libraryEditorAfterPage(); },
  penButtonHtml: function () { return libraryPenButton(); },
  clearAll: function () { libraryPenClear(); },
  undo: function () { libraryEditorUndo(); },
  redo: function () { libraryEditorRedo(); }
};
})();
